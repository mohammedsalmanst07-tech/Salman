# Scam Checker — Core Database Design

> **Status:** Draft awaiting confirmation (no SQL has been written yet).
> **Scope:** 4 core tables strictly based on our interview answers, [PLAN.md](PLAN.md), and existing code (`components/login/loginValidation.js` and `app/`).

---

## 1. Interview Answers Summary

| Topic | Agreed Decision |
| --- | --- |
| **Users & Account Deletion** | Delete the user's account and personal search history, but keep useful scam reports anonymously with no link back to the user (`user_id` set to empty/`NULL`). |
| **Input & Guest Lookups** | Save both the cleaned E.164 phone number (`+919876543210`) and the user's phone-format search text (sanitized & length-limited). Save lookups for both guests (`user_id` empty) and logged-in users. |
| **What Must Never Be Saved** | Never store plain-text passwords (store password hash only), secret keys, raw visitor IP addresses, or unmasked sensitive data. Automatically mask accidental OTPs, bank account numbers, card numbers, or ID numbers in report comments **before** saving. |
| **Result & History** | Store a frozen snapshot of the score/level/indicators shown at lookup time in `search_logs`, and display it alongside the latest live score from `phone_numbers`. |
| **Report Statuses & Trust** | New reports start as `visible` for trusted users and `pending` for new accounts or flagged keywords. Trust comes from **both** an admin flag (`is_trusted`) and automatic rules (account age or approved reports). |
| **Duplicate Reports** | The same logged-in user may report the same phone number again after a cooldown period, while risk scoring counts **unique users**. |
| **Who May See Data** | Users choose per report whether to show their display name or post anonymously (`"Community Member"`). Email addresses are never public. |
| **Deleting Reports** | Soft delete: removed or hidden reports stay marked `hidden` or `deleted` (hidden from public, excluded from risk score, visible only to admins). |
| **Data Retention** | Keep `search_logs` for **90 days** and soft-deleted/hidden reports for **180 days**, then permanently delete them. Keep active scam numbers and visible reports long-term. |
| **Admin Audit Log** | Requested an admin-only `audit_logs` table (never storing passwords or raw sensitive data). *(Listed under Deferred Tables below so this draft stays within 4 core tables.)* |

---

## 2. Security & Privacy Rules (All Tables)

- **No plain-text passwords:** Only a salted password hash (`password_hash`) is stored. Login code already restricts password input to 8–128 characters (`components/login/loginValidation.js`).
- **No secrets or keys:** `DATABASE_URL`, `SESSION_SECRET`, and API keys live only in environment variables, never in database rows.
- **No raw sensitive input:**
  - Report comments are scanned and masked (e.g., `XXXXXX1234`) **before** saving.
  - Phone search input is trimmed, limited to 30 characters, and restricted to phone-format characters only (`0-9`, `+`, `-`, spaces, `(`, `)`) — never arbitrary free text or unvalidated input.
  - Raw visitor IP addresses are never stored.
- **No public emails:** `users.email` is private to the account owner and admins (never returned on public lookup pages).
- **Safe deletion:** Soft-deleted/hidden reports are excluded from public views and risk scores, then purged after 180 days. `search_logs` rows are purged after 90 days.

---

## 3. Core Tables (4 Tables)

### Table 1: `users`

**Why it is needed:** Stores registered accounts and admins so users can sign in, submit/edit reports, view their own search history, and earn or hold trusted status (matching `app/login`, `app/register`, `components/login/loginValidation.js`, and interview Q1/Q5/Q7).

| Column | Type | Key | Rule / Constraints |
| --- | --- | --- | --- |
| `id` | `BIGSERIAL` | `PK` | Auto-increment unique user identifier; never null. |
| `name` | `VARCHAR(80)` | — | Required display name (trimmed, 1–80 chars); shown only when user opts out of anonymous posting. |
| `email` | `VARCHAR(254)` | `UNIQUE` | Required, lowercase, trimmed, valid email format, max **254 chars** (matches `validateEmail` in `components/login/loginValidation.js`). Never public. |
| `password_hash` | `TEXT` | — | Required cryptographic hash only (e.g., bcrypt). Plain-text passwords are never stored (input rule: 8–128 chars before hashing). |
| `role` | `VARCHAR(20)` | — | Required; allowed values: `user`, `admin`. Default: `user`. |
| `is_trusted` | `BOOLEAN` | — | Required; default `false`. Admin-managed trust flag; automatic trust also checks account age (`created_at`) and approved report count. |
| `created_at` | `TIMESTAMPTZ` | — | Required; default current timestamp. Used for automatic trust rules. |

---

### Table 2: `phone_numbers`

**Why it is needed:** Stores one master record per normalized phone number, holding its caller information, cached risk score/level, report count, and admin verification flags so lookups stay fast and consistent (matching `PLAN.md` and `app/tool`).

| Column | Type | Key | Rule / Constraints |
| --- | --- | --- | --- |
| `id` | `BIGSERIAL` | `PK` | Auto-increment unique phone record ID. |
| `phone_e164` | `VARCHAR(20)` | `UNIQUE`, `INDEX` | Required standardized number with `+` and country code (e.g., `+919876543210`). |
| `display_number` | `VARCHAR(30)` | — | Required readable format shown on screen. |
| `country_code` | `VARCHAR(5)` | — | Required short region code (e.g., `IN`, `US`). |
| `caller_name` | `VARCHAR(120)` | — | Optional (`NULL` allowed); known/verified name or most common claimed name. |
| `caller_type` | `VARCHAR(30)` | — | Required; allowed values: `unknown`, `personal`, `business`, `telemarketer`, `robocall`, `scam`. Default: `unknown`. |
| `risk_score` | `SMALLINT` | — | Required; range `0` to `100`. Default: `0`. Recalculated whenever a report is created, edited, approved, hidden, or deleted. |
| `risk_level` | `VARCHAR(20)` | — | Required; allowed values: `unknown`, `low`, `medium`, `high`, `critical`. Default: `unknown`. |
| `total_reports` | `INTEGER` | — | Required; `>= 0`, default `0`. Counts only `visible` reports. |
| `verified_scam` | `BOOLEAN` | — | Required; default `false`. Admin-controlled flag. |
| `verified_safe` | `BOOLEAN` | — | Required; default `false`. Admin-controlled flag (cannot both be `true` with `verified_scam`). |
| `first_seen_at` | `TIMESTAMPTZ` | — | Required; default current timestamp. |
| `last_reported_at` | `TIMESTAMPTZ` | — | Optional (`NULL` until first visible report). |
| `updated_at` | `TIMESTAMPTZ` | — | Required; updated whenever recalculated. |

---

### Table 3: `phone_reports`

**Why it is needed:** Stores community spam/scam/safe reports, masked user feedback, anonymous-posting preference, moderation status, and soft-delete timestamps. It supports Q1 (anonymize on account deletion), Q3 (masked comments), Q5 (trusted vs pending visibility), Q6 (repeat reports with cooldown), Q7 (anonymous option), Q8 (soft delete), and Q9 (180-day purge for hidden/deleted reports).

| Column | Type | Key | Rule / Constraints |
| --- | --- | --- | --- |
| `id` | `BIGSERIAL` | `PK` | Auto-increment unique report ID. |
| `phone_id` | `BIGINT` | `FK`, `INDEX` | Required; references `phone_numbers.id`. |
| `user_id` | `BIGINT` | `FK`, `INDEX` | Optional (`NULL` allowed); references `users.id`. Set to `NULL` if user deletes their account so useful reports remain anonymous. |
| `verdict` | `VARCHAR(20)` | — | Required; allowed values: `scam`, `spam`, `suspicious`, `safe`. |
| `category` | `VARCHAR(40)` | — | Required; allowed values: `bank_otp`, `kyc`, `loan`, `lottery`, `impersonation`, `telemarketing`, `harassment`, `other`. |
| `caller_name_claimed` | `VARCHAR(120)` | — | Optional (`NULL` allowed); sanitized claimed caller name. |
| `comment` | `TEXT` | — | Optional or max 500 chars; sensitive numbers (OTPs, bank/card/ID numbers) must be **masked before saving**. |
| `is_anonymous` | `BOOLEAN` | — | Required; default `false`. When `true` (or when `user_id` is `NULL`), show `"Community Member"` publicly. |
| `status` | `VARCHAR(20)` | `INDEX` | Required; allowed values: `visible`, `pending`, `hidden`, `deleted`. Trusted users start `visible`; new accounts or flagged keywords start `pending`. |
| `deleted_at` | `TIMESTAMPTZ` | — | Optional (`NULL` unless `status` is `hidden` or `deleted`). Used to purge rows after **180 days**. |
| `created_at` | `TIMESTAMPTZ` | `INDEX` | Required; default current timestamp. Used for repeat-report cooldown checks and trend charts. |
| `updated_at` | `TIMESTAMPTZ` | — | Required; updated on edits or status changes. |

---

### Table 4: `search_logs`

**Why it is needed:** Records both guest and logged-in phone number lookups with a frozen snapshot of the score/level/indicators seen that day so `app/history` can show old vs live scores and trend charts stay fast, while automatically expiring after 90 days (Q1, Q2, Q4, Q9).

| Column | Type | Key | Rule / Constraints |
| --- | --- | --- | --- |
| `id` | `BIGSERIAL` | `PK` | Auto-increment unique lookup log ID. |
| `phone_id` | `BIGINT` | `FK`, `INDEX` | Required; references `phone_numbers.id`. |
| `user_id` | `BIGINT` | `FK`, `INDEX` | Optional (`NULL` allowed for guest searches); references `users.id`. Deleted when that user deletes their account. |
| `search_input` | `VARCHAR(30)` | — | Required sanitized phone-format text entered by user (digits, `+`, `-`, space, `(`, `)` only; max 30 chars). Never raw unvalidated text or secrets. |
| `risk_score_at_check` | `SMALLINT` | — | Required; frozen snapshot (`0`–`100`) at lookup time. |
| `risk_level_at_check` | `VARCHAR(20)` | — | Required; frozen level (`unknown`, `low`, `medium`, `high`, `critical`) at lookup time. |
| `indicators_json` | `JSONB` | — | Required; snapshot array of suspicious indicator codes/labels (no personal data or secrets). |
| `checked_at` | `TIMESTAMPTZ` | `INDEX` | Required; default current timestamp. Rows older than **90 days** are purged. |

---

## 4. Mermaid ER Diagram

```mermaid
erDiagram
    users ||--o{ phone_reports : "submits (SET NULL on delete)"
    users ||--o{ search_logs : "performs (CASCADE on delete)"
    phone_numbers ||--o{ phone_reports : "receives"
    phone_numbers ||--o{ search_logs : "is checked in"

    users {
        BIGSERIAL id PK
        VARCHAR_80 name
        VARCHAR_254 email UK
        TEXT password_hash
        VARCHAR_20 role
        BOOLEAN is_trusted
        TIMESTAMPTZ created_at
    }

    phone_numbers {
        BIGSERIAL id PK
        VARCHAR_20 phone_e164 UK
        VARCHAR_30 display_number
        VARCHAR_5 country_code
        VARCHAR_120 caller_name
        VARCHAR_30 caller_type
        SMALLINT risk_score
        VARCHAR_20 risk_level
        INTEGER total_reports
        BOOLEAN verified_scam
        BOOLEAN verified_safe
        TIMESTAMPTZ first_seen_at
        TIMESTAMPTZ last_reported_at
        TIMESTAMPTZ updated_at
    }

    phone_reports {
        BIGSERIAL id PK
        BIGINT phone_id FK
        BIGINT user_id FK "NULL allowed"
        VARCHAR_20 verdict
        VARCHAR_40 category
        VARCHAR_120 caller_name_claimed
        TEXT comment "masked before save"
        BOOLEAN is_anonymous
        VARCHAR_20 status
        TIMESTAMPTZ deleted_at
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    search_logs {
        BIGSERIAL id PK
        BIGINT phone_id FK
        BIGINT user_id FK "NULL for guests"
        VARCHAR_30 search_input "phone chars only"
        SMALLINT risk_score_at_check
        VARCHAR_20 risk_level_at_check
        JSONB indicators_json
        TIMESTAMPTZ checked_at
    }
```

---

## 5. Deferred Tables (Next Step After Core 4)

To keep this design at **4 core tables** as requested, these planned tables from [PLAN.md](PLAN.md) and Q10 can be added in a follow-up step once these 4 are approved:
- **`audit_logs`** (from Q10): Admin-only, read-only record of sensitive moderation actions (never stores passwords or raw sensitive data).
- **`fraud_alerts`** (`PLAN.md`): Active/closed scam warnings linked to a number or general alerts.
- **`report_votes`** (`PLAN.md`): One helpful vote per user per report.
- **`scam_patterns`** (`PLAN.md`): Configurable keywords, prefixes, and sequence rules.
