-- Scam Checker fake sample seed data (PostgreSQL / Neon)
-- Run ONLY against a local/dev database after database/schema.sql.
-- Security notes:
--   - Uses the private `app` schema only (never `public`, no grants to `anon`).
--   - All emails, phone numbers, and password hashes below are FAKE placeholders.
--   - Placeholder hashes are NOT valid bcrypt hashes and cannot authenticate real logins.

-- 1. Fake users (inserted first because reports and search logs reference users)
INSERT INTO app.users (name, email, password_hash, role, is_trusted)
VALUES
  (
    'ZeroTrust Admin',
    'admin@demo.example',
    'placeholder_hash_not_for_login_admin_01',
    'admin',
    TRUE
  ),
  (
    'Asha Demo',
    'asha@demo.example',
    'placeholder_hash_not_for_login_user_02',
    'user',
    TRUE
  ),
  (
    'Rohan Demo',
    'rohan@demo.example',
    'placeholder_hash_not_for_login_user_03',
    'user',
    FALSE
  );

-- 2. Fake phone numbers (mix of critical, high, low, and unknown)
INSERT INTO app.phone_numbers (
  phone_e164,
  display_number,
  country_code,
  caller_name,
  caller_type,
  risk_score,
  risk_level,
  total_reports,
  verified_scam,
  verified_safe,
  last_reported_at
)
VALUES
  (
    '+919999900001',
    '+91 99999 00001',
    'IN',
    'Fake Bank Support',
    'scam',
    88,
    'critical',
    2,
    TRUE,
    FALSE,
    NOW() - INTERVAL '2 hours'
  ),
  (
    '+919999900002',
    '+91 99999 00002',
    'IN',
    'Loan Promo Caller',
    'telemarketer',
    55,
    'high',
    0,
    FALSE,
    FALSE,
    NULL
  ),
  (
    '+919999900003',
    '+91 99999 00003',
    'IN',
    'City Courier Desk',
    'business',
    10,
    'low',
    1,
    FALSE,
    TRUE,
    NOW() - INTERVAL '3 days'
  ),
  (
    '+919999900004',
    '+91 99999 00004',
    'IN',
    NULL,
    'unknown',
    0,
    'unknown',
    0,
    FALSE,
    FALSE,
    NULL
  );

-- 3. Fake phone reports (inserted after users and phone_numbers)
-- Comments show already-masked sensitive numbers (no raw OTPs, bank, or ID numbers).
INSERT INTO app.phone_reports (
  phone_id,
  user_id,
  verdict,
  category,
  caller_name_claimed,
  comment,
  is_anonymous,
  status,
  deleted_at
)
VALUES
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900001'),
    (SELECT id FROM app.users WHERE email = 'asha@demo.example'),
    'scam',
    'bank_otp',
    'Demo Bank KYC Desk',
    'Caller claimed my account was blocked and asked for code XXXXXX4321.',
    FALSE,
    'visible',
    NULL
  ),
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900001'),
    (SELECT id FROM app.users WHERE email = 'admin@demo.example'),
    'scam',
    'impersonation',
    'Card Security Team',
    'Confirmed demo scam number requesting card ending XXXXXX9012.',
    TRUE,
    'visible',
    NULL
  ),
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900002'),
    (SELECT id FROM app.users WHERE email = 'rohan@demo.example'),
    'spam',
    'loan',
    'Instant Cash Offers',
    'Repeatedly called offering an instant loan without documents.',
    FALSE,
    'pending',
    NULL
  ),
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900003'),
    (SELECT id FROM app.users WHERE email = 'asha@demo.example'),
    'safe',
    'other',
    'City Courier Desk',
    'Legitimate delivery confirmation call for a parcel.',
    FALSE,
    'visible',
    NULL
  ),
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900004'),
    (SELECT id FROM app.users WHERE email = 'rohan@demo.example'),
    'spam',
    'other',
    NULL,
    'Test report hidden by moderator during review.',
    TRUE,
    'hidden',
    NOW() - INTERVAL '1 day'
  );

-- 4. Fake search logs (includes guest lookup and older frozen snapshots)
INSERT INTO app.search_logs (
  phone_id,
  user_id,
  search_input,
  risk_score_at_check,
  risk_level_at_check,
  indicators_json,
  checked_at
)
VALUES
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900001'),
    (SELECT id FROM app.users WHERE email = 'asha@demo.example'),
    '+91 99999 00001',
    62,
    'high',
    '["repeated_scam_reports", "otp_keyword_detected"]'::jsonb,
    NOW() - INTERVAL '2 days'
  ),
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900001'),
    NULL,
    '99999-00001',
    88,
    'critical',
    '["verified_scam", "repeated_scam_reports", "identity_mismatch"]'::jsonb,
    NOW() - INTERVAL '1 hour'
  ),
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900002'),
    (SELECT id FROM app.users WHERE email = 'rohan@demo.example'),
    '+91 (99999) 00002',
    55,
    'high',
    '["repeated_digits_pattern"]'::jsonb,
    NOW() - INTERVAL '5 hours'
  ),
  (
    (SELECT id FROM app.phone_numbers WHERE phone_e164 = '+919999900003'),
    (SELECT id FROM app.users WHERE email = 'asha@demo.example'),
    '+91 99999 00003',
    10,
    'low',
    '["verified_safe"]'::jsonb,
    NOW() - INTERVAL '3 days'
  );

-- 5. Verification SELECT joining all 4 tables (hides private emails and respects anonymity)
SELECT
  sl.id AS search_id,
  sl.checked_at,
  sl.search_input,
  COALESCE(searcher.name, 'Guest') AS searched_by,
  pn.phone_e164,
  pn.caller_name,
  sl.risk_score_at_check AS score_then,
  sl.risk_level_at_check AS level_then,
  pn.risk_score AS score_now,
  pn.risk_level AS level_now,
  pr.id AS report_id,
  pr.verdict,
  pr.category,
  pr.status AS report_status,
  CASE
    WHEN pr.id IS NULL THEN NULL
    WHEN pr.is_anonymous OR pr.user_id IS NULL THEN 'Community Member'
    ELSE reporter.name
  END AS reported_by,
  pr.comment
FROM app.search_logs AS sl
INNER JOIN app.phone_numbers AS pn
  ON pn.id = sl.phone_id
LEFT JOIN app.users AS searcher
  ON searcher.id = sl.user_id
LEFT JOIN app.phone_reports AS pr
  ON pr.phone_id = pn.id
  AND pr.status = 'visible'
LEFT JOIN app.users AS reporter
  ON reporter.id = pr.user_id
ORDER BY sl.checked_at DESC, pr.created_at DESC NULLS LAST;
