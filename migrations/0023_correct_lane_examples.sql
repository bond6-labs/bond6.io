-- Correct the two verified retained records immediately; fresh feed items use
-- the general subject rules. Do not alter publication or discovery dates.
UPDATE stories SET lane='human'
WHERE source_id='literary-hub' AND lane='ai'
  AND url='https://lithub.com/2026-was-the-year-of-the-classicist/';
UPDATE stories SET lane='ai'
WHERE source_id='the-decoder' AND lane='human'
  AND url='https://the-decoder.com/nvidia-teams-up-with-ai-labs-and-cybersecurity-firms-to-build-its-next-generation-of-open-ai-models/';
-- The scheduled Rhythm backlog will regenerate these derived signals.
DELETE FROM story_signals WHERE story_url IN (
  'https://lithub.com/2026-was-the-year-of-the-classicist/',
  'https://the-decoder.com/nvidia-teams-up-with-ai-labs-and-cybersecurity-firms-to-build-its-next-generation-of-open-ai-models/'
);
