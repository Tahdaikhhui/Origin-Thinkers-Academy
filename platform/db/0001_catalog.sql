-- Optional D1 schema. Not bound to the static deployment; contains public curriculum only.
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS curriculum (
  id TEXT PRIMARY KEY,
  legacy_id TEXT NOT NULL,
  academy TEXT NOT NULL CHECK(academy IN ('junior','advanced')),
  kind TEXT NOT NULL CHECK(kind IN ('lesson','alphabet')),
  title TEXT NOT NULL,
  domain TEXT NOT NULL,
  stage TEXT NOT NULL,
  summary TEXT NOT NULL,
  chunk_id TEXT NOT NULL,
  review_status TEXT NOT NULL CHECK(review_status IN ('original-review-pending','reviewed')),
  UNIQUE(academy,legacy_id)
);
CREATE INDEX IF NOT EXISTS curriculum_facets ON curriculum(academy,domain,stage,id);
CREATE TABLE IF NOT EXISTS prerequisites (
  entry_id TEXT NOT NULL REFERENCES curriculum(id),
  prerequisite_id TEXT NOT NULL REFERENCES curriculum(id),
  PRIMARY KEY(entry_id,prerequisite_id),
  CHECK(entry_id<>prerequisite_id)
);
CREATE TABLE IF NOT EXISTS catalog_release (
  revision TEXT PRIMARY KEY, manifest_path TEXT NOT NULL, published_at TEXT NOT NULL
);
