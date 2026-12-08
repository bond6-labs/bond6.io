-- Retain, rather than delete, long-observed sources with no accepted items.
-- Reassess their feeds/parser or scope before returning to normal cadence.
UPDATE source_catalogue SET state='watch',tier='slow',expected_minutes=1440,
  last_state_change=CAST(strftime('%s','now') AS INTEGER)*1000,
  state_reason='December review: repeated checks yielded no accepted stories; reduced to daily observation pending feed or selection review.'
WHERE id IN ('platformer','huggingface','qbitai','aigc-weekly') AND state='active';
