-- Homepage and archive status lookups use MAX(ok_at). Avoid scanning every
-- source row for every uncached page request.
CREATE INDEX IF NOT EXISTS source_state_ok_at ON source_state(ok_at DESC);
