-- Scam Checker database verification queries (read-only)
-- Run after database/schema.sql, database/security.sql, and (optionally) database/seed.sql.

-- 1. Tables in schema `app`, and whether RLS is on (all rows must show true)
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'app'
ORDER BY tablename;

-- 2. Columns of every table in schema `app`
SELECT table_name, column_name, data_type
FROM information_schema.columns
WHERE table_schema = 'app'
ORDER BY table_name, ordinal_position;

-- 3. Who may use the tables (`anon` must NOT appear)
SELECT table_name, grantee, privilege_type
FROM information_schema.role_table_grants
WHERE table_schema = 'app'
  AND grantee IN ('anon', 'authenticated', 'service_role')
ORDER BY table_name, grantee, privilege_type;
