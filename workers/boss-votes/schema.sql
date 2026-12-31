CREATE TABLE IF NOT EXISTS votes (
  id TEXT NOT NULL,   -- a random name the visitor's browser made up
  boss TEXT NOT NULL,
  who TEXT NOT NULL,  -- the address mixed with our secret, against many votes from one place
  tier TEXT, lv INTEGER, tries INTEGER, fav INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (id, boss)
);
CREATE INDEX IF NOT EXISTS votes_who ON votes (boss, who);
