# Scam Checker — Project Plan

> **Mentor Note:** This document is our blueprint before we write any code. Keep it simple, build one small piece at a time, and finish **Version 1 (MVP)**—Unknown Phone Number Identification—before adding messages, website URLs, and online offers.

---

## 1. Project Overview

**Scam Checker** is a web app that helps everyday users spot online and phone scams before they lose money or personal data.

- **Main Input (MVP):** An unknown phone number.
- **Main Output (MVP):** A list of **suspicious indicators**, plus a **risk score (0–100)**, **risk level**, **caller information**, **spam reports**, **fraud alerts**, **user feedback**, and **safety recommendations**.
- **Later Versions (Phase 2):** Checking suspicious **messages**, **website URLs**, and **online offers** inside the same app.

### Tech Stack

| Layer | Technology | Why We Use It |
| --- | --- | --- |
| Frontend & Routing | Next.js App Router (16.x, JavaScript) | Already set up in this project (`app/` folder, `@/*` imports) |
| Styling | Tailwind CSS (v4) | Fast, clean, mobile-friendly UI |
| Backend API | Next.js API Route Handlers (`app/api/.../route.js`) | Backend lives in the same project—no separate server needed |
| Database | Neon Postgres | Serverless PostgreSQL that works smoothly with Vercel |
| Charts | ApexCharts (loaded on client side only) | Visual risk gauge, category bars, and report trends |
| Hosting | Vercel | Free student-friendly deployment with automatic previews |

### Existing Starter Setup

Right now the project has: `app/layout.js`, `app/page.js`, `app/globals.css`, `jsconfig.json`, and `next.config.mjs`. We will add packages like `@neondatabase/serverless`, `apexcharts`, `react-apexcharts`, and a password hashing library (e.g., `bcryptjs`) only when we start coding.

### Important Note About Caller Information

Without paying for a commercial telecom API, the app cannot magically know the real owner's SIM registration name for a brand-new phone number. In MVP, **caller information** comes from:
1. **Format & country parsing** (country, formatting, suspicious number patterns).
2. **Community data stored in Neon Postgres** (claimed caller names, caller type, first seen, last reported).
3. **Admin-verified records** (known scam or official numbers).

*(Later, you can optionally connect a third-party lookup API through a server-side API route.)*

---

## 2. Users (Roles & Permissions)

There are three types of users:

| User Type | Who They Are | What They Can Do |
| --- | --- | --- |
| **Guest (Visitor)** | Anyone visiting the site without an account | Search unknown phone numbers, view caller info, suspicious indicators, spam reports, fraud alerts, charts, and safety tips. |
| **Registered User** | Someone who signs up with email and password | Everything a Guest can do, **plus** submit spam/scam/safe reports, leave feedback, mark reports as helpful, view their own past searches, and edit/delete their own reports. |
| **Admin (Team / Moderator)** | Project owners managing data quality | Everything a Registered User can do, **plus** review reported spam, hide fake or abusive reports, verify known scam numbers, create/close official fraud alerts, and manage scam indicator keywords/rules. |

> **Why require login for submitting reports?** It stops bots from flooding the database with fake spam reports and makes moderation much easier for a diploma project. Searching stays public so anyone can check a call quickly.

---

## 3. Screens (Pages)

All screens are mobile-friendly because most people check unknown callers right after a phone call.

| Screen / Route | Who Uses It | What It Shows & Does |
| --- | --- | --- |
| **Home / Search** (`/`) | Everyone | Clean hero heading, big phone number search bar (with country code selector), quick "How it works" steps, recent community fraud alerts, and sample test numbers for demos. |
| **Phone Result** (`/check/[number]`) | Everyone | The main screen. Displays: (1) **Risk Level & Score** (ApexCharts radial gauge), (2) **Caller Info Card** (display number, country, claimed/known name, type, first/last seen), (3) **Suspicious Indicators** list with badges and plain-English reasons, (4) **Active Fraud Alerts**, (5) **ApexCharts Visuals** (donut chart of Safe vs Spam/Scam verdicts, bar chart of report categories), (6) **User Feedback & Reports** list + helpful button, (7) **Safety Recommendations** checklist, and (8) **"Report This Number"** button. |
| **Report Number** (`/report` or modal on result page) | Registered User | Simple form: phone number (pre-filled if opened from result page), verdict (`Scam`, `Spam`, `Suspicious`, `Safe`), category (`Bank/OTP`, `KYC`, `Loan`, `Lottery`, `Impersonation`, `Telemarketing`, `Harassment`, `Other`), optional claimed caller name, and short comment describing what happened. |
| **Fraud Alerts & Trends** (`/alerts`) | Everyone | List of active fraud alerts (filter by severity/category) plus ApexCharts graphs: reports over the last 30 days (area chart) and top scam categories (bar chart). |
| **Login & Register** (`/login`, `/register`) | Guest | Simple email/password forms with clear validation messages. |
| **My Account** (`/account`) | Registered User | Lists the user's submitted reports (edit/delete) and their recent phone number lookups. |
| **Admin Dashboard** (`/admin`) | Admin | Summary stats + small ApexCharts chart (weekly reports), **Moderation Queue** (approve/hide reports), **Manage Fraud Alerts** (create/deactivate alerts), **Verify Numbers** (mark verified scam or safe business), and **Suspicious Rules/Keywords** editor. |
| **About & Safety Guide** (`/safety`) | Everyone | Plain-English tips on avoiding phone scams, how the risk score is calculated, privacy notice, and emergency cybercrime reporting links. |
| **Phase 2 Placeholder** (`/check/message`, `/check/url`, `/check/offer`) | Everyone | *Planned after MVP.* Tabs or cards on the home page marked "Coming Soon" until Phase 2 starts. |

---

## 4. API Routes

All backend endpoints live in `app/api/` as Next.js Route Handlers (`route.js`). Every route validates inputs and returns clear JSON with proper HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `429`, `500`).

### Public Lookup & Alerts

| Method | Route | Purpose | Input | Output |
| --- | --- | --- | --- | --- |
| `GET` | `/api/phones/check?number=...&country=IN` | Normalize number, run indicator rules, read DB history, log check, return full report | Query: `number`, optional `country` | Caller info, risk score, risk level, suspicious indicators, active fraud alerts, chart stats, safety tips, recent visible reports |
| `GET` | `/api/phones/[number]/reports` | Get paginated user reports/feedback for a number | Path: `number`; Query: `page`, `limit`, `verdict` | List of visible reports + total count |
| `GET` | `/api/alerts` | List active fraud alerts | Query: `severity`, `limit` | Array of active fraud alerts |
| `GET` | `/api/trends` | Data for ApexCharts on `/alerts` | Query: `days` (default `30`, max `90`) | Daily report counts, top categories, total checks |

### Authentication & User Actions

| Method | Route | Purpose | Auth | Input | Output |
| --- | --- | --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Create a new user account | Public | `{ name, email, password }` | User info (no password hash) + session cookie |
| `POST` | `/api/auth/login` | Log in and set secure session cookie | Public | `{ email, password }` | User info + session cookie |
| `POST` | `/api/auth/logout` | Clear session cookie | User | None | `{ ok: true }` |
| `GET` | `/api/auth/me` | Check who is logged in | User | None | User profile or `401` |
| `GET` | `/api/account/history` | Get logged-in user's searches and reports | User | Query: `type` | User's own history |

### Reports & Feedback

| Method | Route | Purpose | Auth | Input | Output |
| --- | --- | --- | --- | --- | --- |
| `POST` | `/api/reports` | Submit a spam/scam/safe report & feedback | User | `{ number, country, verdict, category, callerNameClaimed, comment }` | Created report + updated risk summary |
| `PATCH` | `/api/reports/[id]` | Edit own report | Owner / Admin | `{ verdict, category, comment }` | Updated report |
| `DELETE` | `/api/reports/[id]` | Delete own report | Owner / Admin | None | `{ deleted: true }` |
| `POST` | `/api/reports/[id]/helpful` | Mark a report as helpful (toggle, one per user) | User | None | `{ helpfulCount, userMarked }` |

### Admin Only

| Method | Route | Purpose | Auth | Input | Output |
| --- | --- | --- | --- | --- | --- |
| `GET` | `/api/admin/overview` | Moderation stats & weekly chart series | Admin | None | Counts + chart data |
| `GET` | `/api/admin/reports` | List reports for moderation (`pending`, `visible`, `hidden`) | Admin | Query: `status` | Reports list |
| `PATCH` | `/api/admin/reports/[id]` | Hide, restore, or approve a report | Admin | `{ status }` | Updated report |
| `PATCH` | `/api/admin/phones/[id]` | Update caller name, caller type, or `verified_scam` flag | Admin | `{ callerName, callerType, verifiedScam }` | Updated phone record |
| `POST` | `/api/admin/alerts` | Create a fraud alert | Admin | `{ phoneId?, title, severity, description, safetyTip }` | Created alert |
| `PATCH` | `/api/admin/alerts/[id]` | Edit or deactivate a fraud alert | Admin | `{ isActive, title?, description?, severity? }` | Updated alert |
| `GET` / `POST` / `PATCH` | `/api/admin/patterns` | View, add, or turn on/off suspicious keywords & rules | Admin | `{ patternType, patternValue, indicatorLabel, weight, isActive }` | Pattern record(s) |

> **Recalculation rule:** Whenever a report is created, edited, deleted, or hidden by an admin, the backend recalculates that phone number's `risk_score`, `risk_level`, and `total_reports` so the numbers stay accurate.

---

## 5. Database Tables (Neon Postgres)

We use **7 simple tables** for MVP. Every table has a clear job and uses proper foreign keys and indexes.

### Table 1: `users`
Stores user and admin accounts.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGSERIAL` PK | Unique user ID |
| `name` | `VARCHAR(80)` | Display name |
| `email` | `VARCHAR(160)` UNIQUE | Login email (lowercase) |
| `password_hash` | `TEXT` | Hashed password (never plain text) |
| `role` | `VARCHAR(20)` | `'user'` or `'admin'` (default `'user'`) |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` |

### Table 2: `phone_numbers`
One master record per normalized phone number (e.g., `+919876543210`).

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGSERIAL` PK | Unique phone record ID |
| `phone_e164` | `VARCHAR(20)` UNIQUE, INDEX | Normalized digits with `+` and country code |
| `display_number` | `VARCHAR(30)` | Easy-to-read format |
| `country_code` | `VARCHAR(5)` | e.g., `IN`, `US` |
| `caller_name` | `VARCHAR(120)` NULL | Known/verified name or most common name |
| `caller_type` | `VARCHAR(30)` | `unknown`, `personal`, `business`, `telemarketer`, `robocall`, `scam` |
| `risk_score` | `SMALLINT` | Cached score from `0` to `100` |
| `risk_level` | `VARCHAR(20)` | `unknown`, `low`, `medium`, `high`, `critical` |
| `total_reports` | `INTEGER` | Count of visible reports (default `0`) |
| `verified_scam` | `BOOLEAN` | Set by Admin when confirmed scam |
| `verified_safe` | `BOOLEAN` | Set by Admin for verified official numbers |
| `first_seen_at` | `TIMESTAMPTZ` | First time checked or reported |
| `last_reported_at` | `TIMESTAMPTZ` NULL | Most recent report time |
| `updated_at` | `TIMESTAMPTZ` | Updated when recalculated |

### Table 3: `phone_reports`
Community spam reports, verdicts, and user feedback comments.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGSERIAL` PK | Unique report ID |
| `phone_id` | `BIGINT` FK -> `phone_numbers(id)`, INDEX | Which number this report is about |
| `user_id` | `BIGINT` FK -> `users(id)`, INDEX | Who submitted the report |
| `verdict` | `VARCHAR(20)` | `scam`, `spam`, `suspicious`, or `safe` |
| `category` | `VARCHAR(40)` | `bank_otp`, `kyc`, `loan`, `lottery`, `impersonation`, `telemarketing`, `harassment`, `other` |
| `caller_name_claimed` | `VARCHAR(120)` NULL | Who the caller claimed to be |
| `comment` | `TEXT` | Short description (max 500 chars) |
| `helpful_count` | `INTEGER` | Cached count of helpful votes |
| `status` | `VARCHAR(20)` | `visible`, `pending`, or `hidden` |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` |
| `updated_at` | `TIMESTAMPTZ` | Default `NOW()` |

### Table 4: `report_votes`
Prevents one user from clicking "Helpful" 50 times on the same report.

| Column | Type | Notes |
| --- | --- | --- |
| `report_id` | `BIGINT` FK -> `phone_reports(id)` | Report being voted on |
| `user_id` | `BIGINT` FK -> `users(id)` | User voting |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` |
| *Primary Key* | `(report_id, user_id)` | One vote per user per report |

### Table 5: `fraud_alerts`
Official or auto-triggered warnings shown on result pages and `/alerts`.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGSERIAL` PK | Unique alert ID |
| `phone_id` | `BIGINT` FK -> `phone_numbers(id)` NULL | Linked number (`NULL` for general scam alerts) |
| `title` | `VARCHAR(120)` | Short alert headline |
| `severity` | `VARCHAR(20)` | `info`, `warning`, or `danger` |
| `description` | `TEXT` | What the scam does |
| `safety_tip` | `TEXT` | What the user should do |
| `source` | `VARCHAR(20)` | `admin` or `auto_spike` |
| `is_active` | `BOOLEAN` | Default `true` |
| `created_by` | `BIGINT` FK -> `users(id)` NULL | Admin who created it |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` |

### Table 6: `search_logs`
Records phone lookups for trends (ApexCharts) and user search history.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGSERIAL` PK | Unique log ID |
| `phone_id` | `BIGINT` FK -> `phone_numbers(id)`, INDEX | Looked-up number |
| `user_id` | `BIGINT` FK -> `users(id)` NULL | Logged-in user, or `NULL` for guests |
| `risk_score_at_check` | `SMALLINT` | Score shown at that moment |
| `risk_level_at_check` | `VARCHAR(20)` | Risk level shown at that moment |
| `indicators_json` | `JSONB` | Snapshot of suspicious indicators found |
| `checked_at` | `TIMESTAMPTZ`, INDEX | Default `NOW()` |

### Table 7: `scam_patterns`
Stores configurable keywords and rules used to detect suspicious indicators.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGSERIAL` PK | Unique rule ID |
| `pattern_type` | `VARCHAR(30)` | `keyword`, `prefix`, or `sequence_rule` |
| `pattern_value` | `VARCHAR(80)` | e.g., `otp`, `kyc`, `parcel`, `123456` |
| `indicator_label` | `VARCHAR(120)` | Friendly label shown to users |
| `explanation` | `TEXT` | Short plain-English reason |
| `weight` | `SMALLINT` | Risk points added when matched |
| `is_active` | `BOOLEAN` | Default `true` |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` |

### Phase 2 Table (Do Not Build Yet)
- `scam_checks`: A future table for checking suspicious **messages**, **website URLs**, and **online offers** (`check_type`, `input_text`, `risk_score`, `indicators_json`, `user_id`, `created_at`).

---

## 6. How Suspicious Indicators & Risk Score Work

We want a transparent, easy-to-explain scoring system (no "mystery black box"!).

| Indicator Category | Example Suspicious Indicator | Example Points |
| --- | --- | --- |
| **Number format / pattern** | Repeated digits (`9999999999`), sequential digits, invalid length/prefix | +10 to +20 |
| **Report volume** | Multiple distinct users reported this number as `spam` or `scam` | +10 to +30 |
| **Recent spike** | 3 or more scam/spam reports in the last 24 hours | +15 |
| **High scam ratio** | Over 60% of verdicts are `scam` or `spam` | +15 |
| **Scam keywords in feedback** | Reports mention `OTP`, `KYC`, `bank blocked`, `arrest`, `lottery`, `UPI PIN` | +5 each (capped) |
| **Claimed identity mismatch** | Different reporters say this number claimed to be different banks/agencies | +15 |
| **Active fraud alert / verified scam** | Admin confirmed scam or auto-spike alert is active | +40 (or jump to `Critical`) |
| **Safe community offset** | Verified official number or mostly `safe` reports | Subtract points (down to `0`) |

**Risk Level Mapping (capped 0–100):**
- No reports & no pattern flags → **Unknown** (`"No reports yet — stay cautious."`)
- `0–24` → **Low Risk**
- `25–49` → **Medium Risk**
- `50–74` → **High Risk**
- `75–100` → **Critical Risk**

---

## 7. Data Flow (Mermaid Flowchart)

This flowchart shows both main journeys: **checking an unknown phone number** and **submitting a report/feedback**.

```mermaid
flowchart TD
    A["User opens Scam Checker"] --> B{"Choose Action"}

    B -->|"Search Phone Number"| C["Enter number & country code"]
    C --> D["GET /api/phones/check"]
    D --> E["Validate & normalize number to E.164"]
    E -->|"Invalid format"| F["Return 400 error & show helpful message"]
    E -->|"Valid number"| G["Query Neon Postgres: phone_numbers, phone_reports, fraud_alerts, scam_patterns"]
    G --> H["Analyze suspicious indicators & calculate risk score"]
    H --> I["Save lookup snapshot to search_logs"]
    I --> J["Return JSON: caller info, indicators, alerts, reports, chart stats, safety tips"]
    J --> K["Render /check/number page with ApexCharts & safety checklist"]

    B -->|"Report / Give Feedback"| L{"Logged in?"}
    L -->|"No"| M["Redirect to /login or /register"]
    M --> L
    L -->|"Yes"| N["Fill report form: verdict, category, claimed name, comment"]
    N --> O["POST /api/reports"]
    O --> P["Validate input, sanitize text, check rate limit"]
    P -->|"Invalid or spammy"| Q["Return 400 or 429 error"]
    P -->|"Valid"| R["Save row in phone_reports & upsert phone_numbers"]
    R --> S["Recalculate risk score, total_reports & check auto-alert spike"]
    S --> T["Update phone_numbers (and create fraud_alerts if spike detected)"]
    T --> U["Show updated risk score & feedback on result page"]

    V["Admin opens /admin"] --> W["Review pending/flagged reports & manage fraud alerts"]
    W --> X["PATCH /api/admin/*"]
    X --> S
```

---

## 8. Security Risks & How We Protect Against Them

| Security Risk | What Could Go Wrong (Simple English) | How We Prevent It |
| --- | --- | --- |
| **SQL Injection** | An attacker types malicious SQL into the search bar or comment box to steal or delete database data. | Always use **parameterized queries** (`$1, $2` or tagged SQL templates from Neon)—never join user input directly into SQL strings. |
| **XSS (Cross-Site Scripting)** | A user writes `<script>...</script>` in a report comment so it runs in other visitors' browsers. | React escapes text automatically when rendered normally. Never use `dangerouslySetInnerHTML`. Validate and limit comment length on the server. |
| **Fake Reports / Vote Manipulation** | Scammers flood a legitimate business with fake scam reports, or mark their own scam number as "Safe". | Require login to submit reports/votes, enforce one helpful vote per user, add per-user rate limits (e.g., max 5 reports/hour), keep an admin moderation queue, and count **unique users** rather than raw report count in the score. |
| **Weak Passwords & Stolen Accounts** | If passwords are saved as plain text, a database leak exposes every user. | Hash passwords with `bcryptjs` (or `argon2`), store sessions in `HttpOnly`, `Secure`, `SameSite=Lax` cookies, and never return `password_hash` in API responses. |
| **Broken Access Control (Admin Routes)** | A normal user tries calling `/api/admin/alerts` directly to post fake warnings or delete reports. | Check session **and** `role === 'admin'` inside every admin API route on the server (never rely on hiding buttons in the UI). For edits/deletes, verify `report.user_id === currentUser.id`. |
| **Abuse / Bot Scraping (DoS)** | Bots call `/api/phones/check` thousands of times to exhaust Neon database or Vercel quotas. | Add basic rate limiting on lookup and auth routes, validate number length strictly before querying Postgres, and add database indexes so queries stay fast. |
| **Exposing Secrets on GitHub / Client** | Database password (`DATABASE_URL`) or auth secret gets pushed to GitHub or sent to the browser. | Store secrets only in `.env.local` (ignored by `.gitignore`) and Vercel Environment Variables. Never prefix secrets with `NEXT_PUBLIC_`. |
| **Privacy & Personal Data Leaks** | Reporters accidentally post their own bank details, OTPs, or home address in comments, or the app tracks visitors too closely. | Show a clear warning above the comment box ("Do not share OTPs, bank numbers, or personal addresses"). Do not store raw visitor IP addresses in `search_logs`. Warn users that reports are community-submitted. |
| **Defamation / Legal Risk** | Presenting an unverified accusation as proven fact. | Use careful wording like *"Community-reported"*, *"Potential risk"*, and *"Suspicious indicators detected"* instead of calling every number a guaranteed criminal. Give admins a quick button to hide disputed reports. |

---

## 9. Step-by-Step Build Plan (Feature by Feature)

Follow these features **in order**. Finish and test each step before moving to the next!

### Feature 1: Project Setup, Layout & Neon Database Connection
- **Goal:** Connect the app to Neon Postgres, create tables, add sample seed data, and build the shared navigation bar + footer.
- **Tasks:**
  1. Set up a free Neon Postgres project and add `DATABASE_URL` and `SESSION_SECRET` to `.env.local`.
  2. Install `@neondatabase/serverless`, `bcryptjs`, `apexcharts`, `react-apexcharts`.
  3. Create `lib/db.js` (database helper) and `db/schema.sql` (the 7 tables above).
  4. Create `db/seed.sql` with 8–10 fake test numbers (mix of `critical`, `high`, `medium`, `low`, and `unknown`), sample reports, 2–3 fraud alerts, and default `scam_patterns` keywords.
  5. Build shared Header/Footer layout in `app/layout.js` with Tailwind CSS.
- **Done When:** Tables exist in Neon, seed data is loaded, and the home layout renders cleanly on desktop and mobile.

### Feature 2: Phone Number Normalization & Indicator Engine (Core Logic)
- **Goal:** Create reusable server-side JavaScript logic to clean phone numbers and compute suspicious indicators.
- **Tasks:**
  1. Create `lib/phone.js` to strip spaces/dashes, validate digits, and convert numbers to E.164 format (default country selectable, e.g., `IN`).
  2. Create `lib/riskEngine.js` to check number patterns, count unique reporters, detect 24-hour spikes, match `scam_patterns` keywords in report comments, check claimed caller-name mismatches, and compute score (0–100), risk level, indicator list, and safety recommendations.
  3. Test `riskEngine.js` with sample inputs (invalid number, brand-new number, repeated digits, heavily reported OTP scam number).
- **Done When:** Same input always gives a predictable score, clear indicators, and helpful safety tips.

### Feature 3: Unknown Phone Number Search & Result Screen
- **Goal:** Users can enter an unknown number on `/` and view the full analysis on `/check/[number]`.
- **Tasks:**
  1. Build the Home page (`/`) with a large phone search form, country dropdown, quick test number chips, and recent alerts section.
  2. Build `GET /api/phones/check` (validate, normalize, query Neon, run `riskEngine`, log into `search_logs`, return JSON).
  3. Build `GET /api/phones/[number]/reports` for paginated feedback.
  4. Build `/check/[number]` showing:
     - Risk level banner & score gauge (ApexCharts radial bar)
     - Caller information card
     - Suspicious indicators list with severity badges
     - Active fraud alerts
     - Safety recommendations checklist
     - Report verdict donut chart & category bar chart (ApexCharts client wrapper loaded with `ssr: false`)
     - Community feedback / reports list
- **Done When:** Searching any seeded or new phone number loads accurate data, indicators, and charts without errors.

### Feature 4: User Authentication (Register, Login, Logout, Roles)
- **Goal:** Users can create accounts securely, log in, log out, and keep track of their own activity.
- **Tasks:**
  1. Create `lib/auth.js` for password hashing (`bcryptjs`) and signed `HttpOnly` session cookies (using `SESSION_SECRET`).
  2. Build `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`.
  3. Build `/login` and `/register` pages with clean inline error messages.
  4. Add a helper function `requireUser()` and `requireAdmin()` so protected API routes stay tidy.
  5. Show Login / Register or User Name / Logout in the navbar.
- **Done When:** New users can register, stay logged in across page refreshes, log out, and cannot access admin routes.

### Feature 5: Spam Reports, User Feedback & Helpful Votes
- **Goal:** Logged-in users can report unknown numbers, share what happened, edit/delete their own reports, and vote reports as helpful.
- **Tasks:**
  1. Build `POST /api/reports` with input validation, rate limiting, `phone_numbers` upsert, risk score recalculation, and automatic spike alert creation (e.g., if 3+ scam reports arrive within 24 hours).
  2. Build `PATCH` and `DELETE /api/reports/[id]` (owner or admin only) that also recalculate the phone's risk score.
  3. Build `POST /api/reports/[id]/helpful` (toggle vote in `report_votes` and update `helpful_count`).
  4. Build the Report form (`/report` + pre-filled link from `/check/[number]`).
  5. Build `/account` showing the user's submitted reports and recent lookups (`GET /api/account/history`).
- **Done When:** Submitting a new report updates the phone's risk score, suspicious indicators, charts, and feedback list immediately.

### Feature 6: Fraud Alerts & Trends Dashboard (ApexCharts)
- **Goal:** Help users see active scam warnings and understand trending phone scams visually.
- **Tasks:**
  1. Build `GET /api/alerts` and `GET /api/trends`.
  2. Build `/alerts` with filterable active alert cards (severity badges + safety tips).
  3. Add ApexCharts visualizations on `/alerts`:
     - **Reports & Lookups (Last 30 Days)** — area/line chart
     - **Top Scam Categories** — horizontal bar chart
  4. Show top 3 active alerts on the Home page (`/`).
- **Done When:** `/alerts` shows live database counts and smooth responsive charts (including an empty state if there is little data).

### Feature 7: Admin Moderation Dashboard
- **Goal:** Team admins can keep data clean, verify dangerous numbers, publish fraud alerts, and update indicator rules.
- **Tasks:**
  1. Build `/api/admin/overview`, `/api/admin/reports`, `/api/admin/phones/[id]`, `/api/admin/alerts`, and `/api/admin/patterns` (all protected by `requireAdmin()`).
  2. Build `/admin` with tabs: **Overview**, **Moderation Queue**, **Phone Numbers**, **Fraud Alerts**, and **Indicator Rules**.
  3. Add a small ApexCharts weekly report volume chart on the Overview tab.
  4. Verify hiding a report automatically recalculates that number's risk score.
- **Done When:** Normal users receive `403 Forbidden` on admin routes, while an admin can moderate reports and publish alerts that appear immediately on public screens.

### Feature 8: Safety Guide, Polish, Testing & Deployment
- **Goal:** Make the project presentation-ready and live on Vercel.
- **Tasks:**
  1. Build `/safety` explaining how to handle scam calls, how risk scoring works, and privacy rules.
  2. Review every screen on mobile width, add loading skeletons and friendly error/empty states.
  3. Run `npm run lint` and `npm run build` locally to catch issues before deploying.
  4. Push to GitHub, connect the repo to **Vercel**, add `DATABASE_URL` and `SESSION_SECRET` in Vercel Project Settings, and deploy.
  5. Test the live URL end-to-end (search, chart render, register/login, submit report, admin moderation).
- **Done When:** Live Vercel app works smoothly for your diploma demo.

### Phase 2 (After MVP Works & Is Deployed)
Once Unknown Phone Number Identification is complete, expand Scam Checker using the same UI design and risk-score pattern:
1. **Suspicious Message Checker** (`/check/message`) — scan SMS/WhatsApp text for urgency, fake links, OTP requests, and prize claims.
2. **Website URL Checker** (`/check/url`) — check suspicious links for lookalike domains, missing HTTPS, URL shorteners, and risky keywords.
3. **Online Offer Checker** (`/check/offer`) — evaluate "too good to be true" discounts, advance-fee requests, and fake job/investment offers.

---

## 10. Suggested Folder Structure

```text
app/
  layout.js
  globals.css
  page.js                     # Home / Phone search
  check/[number]/page.js      # Phone result & indicators
  report/page.js              # Submit report & feedback
  alerts/page.js              # Fraud alerts & ApexCharts trends
  safety/page.js              # Safety tips & FAQ
  login/page.js
  register/page.js
  account/page.js             # User reports & search history
  admin/page.js               # Moderation dashboard
  api/
    phones/check/route.js
    phones/[number]/reports/route.js
    alerts/route.js
    trends/route.js
    reports/route.js
    reports/[id]/route.js
    reports/[id]/helpful/route.js
    auth/register/route.js
    auth/login/route.js
    auth/logout/route.js
    auth/me/route.js
    account/history/route.js
    admin/overview/route.js
    admin/reports/route.js
    admin/reports/[id]/route.js
    admin/phones/[id]/route.js
    admin/alerts/route.js
    admin/alerts/[id]/route.js
    admin/patterns/route.js
components/
  Navbar.js
  Footer.js
  PhoneSearchForm.js
  RiskBadge.js
  IndicatorList.js
  SafetyChecklist.js
  ReportCard.js
  charts/                     # Client-only ApexCharts wrappers
    RiskGaugeChart.js
    VerdictDonutChart.js
    CategoryBarChart.js
    TrendsAreaChart.js
lib/
  db.js                       # Neon Postgres client
  phone.js                    # Phone validation & E.164 normalization
  riskEngine.js               # Suspicious indicator & risk score logic
  auth.js                     # Password hashing, session cookies, guards
db/
  schema.sql
  seed.sql
docs/
  PLAN.md
```

---

## 11. Suggested Team Split (If Working in a Group of 2–4)

- **Member 1 (Database & Core Logic):** `db/schema.sql`, `db/seed.sql`, `lib/db.js`, `lib/phone.js`, `lib/riskEngine.js`.
- **Member 2 (API & Auth):** `lib/auth.js`, `/api/phones/*`, `/api/reports/*`, `/api/auth/*`, `/api/admin/*`.
- **Member 3 (Public UI & Charts):** Home search page, `/check/[number]`, `/alerts`, `/safety`, ApexCharts components.
- **Member 4 (Forms, Admin UI & QA):** `/login`, `/register`, `/report`, `/account`, `/admin`, mobile responsiveness, and Vercel testing.

> **Final Mentor Tip:** Keep commits small, test with fake data (never real people's private phone numbers in screenshots or GitHub), and make sure you can explain every line of your risk scoring logic during your viva/presentation!
