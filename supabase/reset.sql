-- ============================================
-- RESET — drops everything and starts fresh
-- Run this BEFORE schema.sql if tables already exist
-- ============================================

DROP TABLE IF EXISTS votes CASCADE;
DROP TABLE IF EXISTS videos CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS tools CASCADE;

DROP FUNCTION IF EXISTS increment_vote_count() CASCADE;
