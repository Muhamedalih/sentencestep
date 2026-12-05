-- Admin > Video factory: the Admin picks where each video's English text comes from.
-- 'captions': copied from the video's own captions (manual, else YouTube's automatic ones; speech
-- recognition only when it has none). 'speech': written by speech recognition on the owner's PC.
-- Safe to run before or after the code; old rows keep 'captions' (what they were made with).
alter table video_factory
  add column if not exists text_from text not null default 'captions'
    check (text_from in ('captions', 'speech'));
