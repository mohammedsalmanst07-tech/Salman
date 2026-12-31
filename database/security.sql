-- Scam Checker database security setup (PostgreSQL / Supabase / Neon)
-- Run after database/schema.sql.
-- Safe to re-run (idempotent): enabling RLS and repeating grants will not error.
-- Security rules:
--   - Uses the private `app` schema only.
--   - Grants nothing to `anon` or `public`.

-- 1. Enable Row Level Security (RLS) on every table in schema `app`.
-- With no policies created for `anon` or `authenticated`, direct client access is blocked.
DO $$
DECLARE
  t RECORD;
BEGIN
  FOR t IN
    SELECT tablename
    FROM pg_tables
    WHERE schemaname = 'app'
  LOOP
    EXECUTE format('ALTER TABLE app.%I ENABLE ROW LEVEL SECURITY', t.tablename);
  END LOOP;
END $$;

-- 2. Grant schema, table, and sequence access only to `service_role` (when it exists,
-- e.g., on Supabase). Skips cleanly on Neon / plain Postgres without failing.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'service_role') THEN
    GRANT USAGE ON SCHEMA app TO service_role;
    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA app TO service_role;
    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA app TO service_role;
  END IF;
END $$;
