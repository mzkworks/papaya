-- Papaya Database Schema
-- Run this in the Supabase SQL Editor
-- Safe to re-run (uses IF NOT EXISTS throughout)

-- ============================================
-- TABLES
-- ============================================

CREATE TABLE IF NOT EXISTS categories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tools (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS videos (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  url text NOT NULL,
  embed_url text NOT NULL,
  thumbnail_url text NOT NULL,
  platform text NOT NULL CHECK (platform IN ('youtube', 'tiktok', 'x')),
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  tool_id uuid REFERENCES tools(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  is_ripe_pick boolean DEFAULT false,
  ripe_pick_position int CHECK (ripe_pick_position IN (1, 2, 3)),
  vote_count int DEFAULT 0,
  submitter_name text,
  submitter_email text,
  description text,
  created_at timestamptz DEFAULT now(),
  approved_at timestamptz
);

CREATE TABLE IF NOT EXISTS votes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  video_id uuid REFERENCES videos(id) ON DELETE CASCADE NOT NULL,
  ip_address text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Indexes (safe to re-run)
CREATE INDEX IF NOT EXISTS idx_votes_video_ip ON votes(video_id, ip_address);
CREATE INDEX IF NOT EXISTS idx_votes_created_at ON votes(created_at);
CREATE INDEX IF NOT EXISTS idx_videos_status ON videos(status);
CREATE INDEX IF NOT EXISTS idx_videos_ripe_pick ON videos(is_ripe_pick) WHERE is_ripe_pick = true;

-- ============================================
-- VOTE INCREMENT FUNCTION
-- ============================================

CREATE OR REPLACE FUNCTION increment_vote_count()
RETURNS trigger AS $$
BEGIN
  UPDATE videos SET vote_count = vote_count + 1 WHERE id = NEW.video_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_vote_insert ON votes;
CREATE TRIGGER on_vote_insert
  AFTER INSERT ON votes
  FOR EACH ROW EXECUTE FUNCTION increment_vote_count();

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;

-- Drop existing policies before recreating (safe re-run)
DROP POLICY IF EXISTS "Public can view approved videos" ON videos;
DROP POLICY IF EXISTS "Authenticated users can view all videos" ON videos;
DROP POLICY IF EXISTS "Service role full access on videos" ON videos;
DROP POLICY IF EXISTS "Public can insert votes" ON votes;
DROP POLICY IF EXISTS "Service role can read votes" ON votes;
DROP POLICY IF EXISTS "Public can view categories" ON categories;
DROP POLICY IF EXISTS "Service role full access on categories" ON categories;
DROP POLICY IF EXISTS "Public can view tools" ON tools;
DROP POLICY IF EXISTS "Service role full access on tools" ON tools;

-- Videos: public can read approved only
CREATE POLICY "Public can view approved videos"
  ON videos FOR SELECT
  USING (status = 'approved');

-- Videos: authenticated admin users can read all statuses
CREATE POLICY "Authenticated users can view all videos"
  ON videos FOR SELECT
  USING (auth.role() = 'authenticated');

-- Videos: service role can do everything (admin)
CREATE POLICY "Service role full access on videos"
  ON videos FOR ALL
  USING (auth.role() = 'service_role');

-- Votes: public can insert
CREATE POLICY "Public can insert votes"
  ON votes FOR INSERT
  WITH CHECK (true);

-- Votes: service role can read (for dedup checks)
CREATE POLICY "Service role can read votes"
  ON votes FOR SELECT
  USING (auth.role() = 'service_role');

-- Categories: public read
CREATE POLICY "Public can view categories"
  ON categories FOR SELECT
  USING (true);

-- Categories: service role writes
CREATE POLICY "Service role full access on categories"
  ON categories FOR ALL
  USING (auth.role() = 'service_role');

-- Tools: public read
CREATE POLICY "Public can view tools"
  ON tools FOR SELECT
  USING (true);

-- Tools: service role writes
CREATE POLICY "Service role full access on tools"
  ON tools FOR ALL
  USING (auth.role() = 'service_role');

-- ============================================
-- SEED DATA (skips duplicates via ON CONFLICT)
-- ============================================

INSERT INTO categories (name, slug) VALUES
  ('Cinematic / Film', 'cinematic'),
  ('Animation', 'animation'),
  ('Music Video', 'music-video'),
  ('Short Film', 'short-film'),
  ('Experimental / Art', 'experimental'),
  ('Commercial / Brand', 'commercial'),
  ('Documentary', 'documentary'),
  ('Comedy / Viral', 'comedy')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO tools (name, slug) VALUES
  ('Kling', 'kling'),
  ('Runway', 'runway'),
  ('Sora', 'sora'),
  ('Hailuo', 'hailuo'),
  ('Pika', 'pika'),
  ('Luma Dream Machine', 'luma'),
  ('Seedance', 'seedance'),
  ('Veo', 'veo'),
  ('Other', 'other')
ON CONFLICT (slug) DO NOTHING;
