/*
# Create site content tables for Save McAuliffe campaign site

1. New Tables
- `site_settings`: key/value store for editable site-wide strings (banner text, URLs, recipient emails).
- `timeline_items`: official LWSD realignment dates/meetings, ordered by `sort_order`.
- `fact_cards`: the 4 "Why Closing McAuliffe Doesn't Make Sense" cards, ordered.
- `faq_items`: parent FAQ accordion entries, ordered.
- `yard_signs`: printable yard sign slogans, ordered.

2. Columns
- `site_settings`: `key` (text, primary key), `value` (text), `updated_at`.
- `timeline_items`: `id`, `date_label`, `title`, `description`, `is_urgent` (boolean), `start_at` (timestamptz, optional), `end_at`, `location`, `sort_order`, `created_at`.
- `fact_cards`: `id`, `title`, `body`, `icon` (lucide icon name), `sort_order`, `created_at`.
- `faq_items`: `id`, `question`, `answer`, `sort_order`, `created_at`.
- `yard_signs`: `id`, `slogan`, `sort_order`, `custom_image_url` (optional admin-uploaded PNG), `created_at`.

3. Security
- RLS enabled on every table.
- Public read (SELECT) for `anon` + `authenticated` on all five tables.
- Writes restricted to `authenticated` users only (organizers with admin login).
- Explicit GRANTs: SELECT to anon+authenticated; INSERT/UPDATE/DELETE to authenticated only.

4. Notes
- All content is seeded with the campaign's pre-populated LWSD realignment data.
- Each seed insert is guarded (only if table empty) so re-running never duplicates.
*/

CREATE TABLE IF NOT EXISTS site_settings (
  key text PRIMARY KEY,
  value text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON site_settings TO anon, authenticated;
GRANT INSERT, UPDATE ON site_settings TO authenticated;

DROP POLICY IF EXISTS "Public read site settings" ON site_settings;
CREATE POLICY "Public read site settings"
  ON site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins update site settings" ON site_settings;
CREATE POLICY "Admins update site settings"
  ON site_settings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins insert site settings" ON site_settings;
CREATE POLICY "Admins insert site settings"
  ON site_settings FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS timeline_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date_label text NOT NULL,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  is_urgent boolean NOT NULL DEFAULT false,
  start_at timestamptz,
  end_at timestamptz,
  location text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE timeline_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON timeline_items TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON timeline_items TO authenticated;

DROP POLICY IF EXISTS "Public read timeline" ON timeline_items;
CREATE POLICY "Public read timeline"
  ON timeline_items FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins insert timeline" ON timeline_items;
CREATE POLICY "Admins insert timeline"
  ON timeline_items FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins update timeline" ON timeline_items;
CREATE POLICY "Admins update timeline"
  ON timeline_items FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins delete timeline" ON timeline_items;
CREATE POLICY "Admins delete timeline"
  ON timeline_items FOR DELETE
  TO authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS fact_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'school',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE fact_cards ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON fact_cards TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON fact_cards TO authenticated;

DROP POLICY IF EXISTS "Public read fact cards" ON fact_cards;
CREATE POLICY "Public read fact cards"
  ON fact_cards FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins insert fact cards" ON fact_cards;
CREATE POLICY "Admins insert fact cards"
  ON fact_cards FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins update fact cards" ON fact_cards;
CREATE POLICY "Admins update fact cards"
  ON fact_cards FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins delete fact cards" ON fact_cards;
CREATE POLICY "Admins delete fact cards"
  ON fact_cards FOR DELETE
  TO authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS faq_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE faq_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON faq_items TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON faq_items TO authenticated;

DROP POLICY IF EXISTS "Public read faq" ON faq_items;
CREATE POLICY "Public read faq"
  ON faq_items FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins insert faq" ON faq_items;
CREATE POLICY "Admins insert faq"
  ON faq_items FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins update faq" ON faq_items;
CREATE POLICY "Admins update faq"
  ON faq_items FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins delete faq" ON faq_items;
CREATE POLICY "Admins delete faq"
  ON faq_items FOR DELETE
  TO authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS yard_signs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slogan text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  custom_image_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE yard_signs ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON yard_signs TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON yard_signs TO authenticated;

DROP POLICY IF EXISTS "Public read yard signs" ON yard_signs;
CREATE POLICY "Public read yard signs"
  ON yard_signs FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins insert yard signs" ON yard_signs;
CREATE POLICY "Admins insert yard signs"
  ON yard_signs FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins update yard signs" ON yard_signs;
CREATE POLICY "Admins update yard signs"
  ON yard_signs FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins delete yard signs" ON yard_signs;
CREATE POLICY "Admins delete yard signs"
  ON yard_signs FOR DELETE
  TO authenticated
  USING (true);

-- ============ Seed data ============
INSERT INTO site_settings (key, value)
SELECT * FROM (VALUES
  ('banner_text', 'URGENT: LWSD Draft Scenario Feedback Due Friday, December 18, 2026! Speak up now to protect Christa McAuliffe Elementary.'),
  ('banner_enabled', 'true'),
  ('banner_cta_label', 'Email LWSD Now'),
  ('feedback_url', 'https://www.lwsd.org/realignment'),
  ('petition_url', 'https://www.change.org/'),
  ('yardsign_pdf_url', ''),
  ('recipient_emails', 'BoundaryCommittee@lwsd.org'),
  ('scenarios_url', 'https://www.lwsd.org/realignment/december-2026-open-house-scenarios'),
  ('faq_source_url', 'https://www.lwsd.org/realignment/realignment-faq')
) AS seed(key, value)
WHERE NOT EXISTS (SELECT 1 FROM site_settings);

INSERT INTO timeline_items (date_label, title, description, is_urgent, start_at, end_at, location, sort_order)
SELECT * FROM (VALUES
  ('Dec 7–10, 2026', 'Board Study Session & First Round of Open Houses',
   'LWSD Board Study Session and the first round of community open houses at Juanita, Lake Washington, Redmond, and Eastlake High Schools. Draft scenarios A & B for the Eastlake Learning Area were presented.',
   false, '2026-12-07T18:00:00-08:00'::timestamptz, '2026-12-10T20:00:00-08:00'::timestamptz, 'Juanita, Lake Washington, Redmond & Eastlake High Schools', 1),
  ('Dec 18, 2026', 'Community Feedback Deadline — URGENT',
   'Deadline to submit community feedback on the December draft scenarios. Every email and official feedback form counts — speak up before this date to protect McAuliffe.',
   true, '2026-12-18T23:59:00-08:00'::timestamptz, NULL::timestamptz, '', 2),
  ('Jan 28–29, 2027', 'Second Round of Open Houses',
   'LWSD holds a second round of open houses with updated realignment scenarios based on community feedback. Attend and keep the pressure on.',
   false, '2027-01-28T18:00:00-08:00'::timestamptz, '2027-01-29T20:00:00-08:00'::timestamptz, 'LWSD (locations TBD)', 3),
  ('Feb 8, 2027', 'School Board Study Session — Boundary Process Update',
   'The School Board receives a boundary process update. Public meeting — watch for the agenda and attend or stream online.',
   false, '2027-02-08T17:00:00-08:00'::timestamptz, NULL::timestamptz, 'LWSD Resource Center, Redmond', 4),
  ('Mar 22, 2027', 'School Board Meeting — Final Recommendation',
   'The School Board is presented with the final Boundary & Enrollment Realignment recommendation. This is the decision point — testify if you can.',
   false, '2027-03-22T17:00:00-07:00'::timestamptz, NULL::timestamptz, 'LWSD Resource Center, Redmond', 5),
  ('Sep 2028', 'Realignment Implemented',
   'Boundary & Enrollment Realignment takes effect for the 2028–29 school year.',
   false, '2028-09-01T08:00:00-07:00'::timestamptz, NULL::timestamptz, '', 6)
) AS seed(date_label, title, description, is_urgent, start_at, end_at, location, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM timeline_items);

INSERT INTO fact_cards (title, body, icon, sort_order)
SELECT * FROM (VALUES
  ('McAuliffe Is 95% Full — Not Under-Enrolled',
   'According to LWSD''s own August/December 2026 enrollment data, McAuliffe enrolls 437 students in a 460-student building (95% utilization). Closing a full neighborhood school contradicts the stated goal of addressing declining enrollment.',
   'school', 1),
  ('126%–130% Overcrowding in Draft Scenarios',
   'Under LWSD''s Eastlake Learning Area Scenarios A & B, combining the McAuliffe/Smith boundaries and shifting students into neighboring schools pushes receiving buildings up to 126%–130% capacity (e.g., 627 students in a 483-capacity school), sacrificing art, music, counseling, and special education spaces.',
   'users', 2),
  ('Cross-City & Highway Busing',
   'Displacing Sammamish families forces young K–5 students onto longer daily bus commutes — including shifts toward Dickinson ES across city/learning-area lines — to backfill empty seats elsewhere.',
   'bus', 3),
  ('Irreplaceable Public Land & Ongoing New Housing',
   'McAuliffe anchors one of Sammamish''s oldest, most established neighborhoods where new homes are still actively being built. Once public school land is sold, it is gone forever and cannot be replaced as new families move in.',
   'landmark', 4)
) AS seed(title, body, icon, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM fact_cards);

INSERT INTO faq_items (question, answer, sort_order)
SELECT * FROM (VALUES
  ('Has LWSD already decided which school will close?',
   'No. The December 2026 scenarios are drafts. LWSD states that no school closure has been decided and community feedback matters. The final recommendation goes to the School Board on March 22, 2027, with implementation for September 2028. Speaking up before December 18, 2026 is the single most effective thing you can do right now. (Source: LWSD Realignment FAQ and Policy 6883 — School Closure.)',
   1),
  ('Why is McAuliffe listed in Scenarios A & B if it is 95% full?',
   'LWSD''s realignment process looks at whole learning areas, not single buildings: McAuliffe and Smith are both named because the draft scenarios consolidate their combined boundaries into one building. But per LWSD''s own enrollment data, McAuliffe runs at 95% utilization (437 of 460 seats) while many receiving buildings in the scenarios would rise to 126%–130% capacity. Closing a full school to relieve emptier ones is a land-value outcome, not an enrollment outcome — and parents should demand the district''s own data be explained in public.',
   2),
  ('What does 126%–130% utilization mean for receiving schools?',
   'Utilization above 100% means classes are held in spaces not designed for instruction. At 126%–130%, receiving schools like the 627-in-483 example must convert art rooms, music rooms, counseling offices, and special education service space into regular classrooms — eliminating the very programs state law and LWSD policy require. Boundaries that "save" a building by hollowing out programs at another are not a real solution.',
   3),
  ('How do new housing builds in Sammamish impact long-term capacity?',
   'Enrollment forecasts typically weight recent births and current cohorts, but McAuliffe''s attendance area is one of Sammamish''s oldest, most established neighborhoods — and new single-family homes are still actively being built inside it today. New homes mean new students within the current, state-mandated school supply window. Selling a functioning, full school inside an area with active residential construction is irreversible: once the land is surplus and sold, the district can never buy it back.',
   4),
  ('How can neighbors without school-aged children help before December 18?',
   'Plenty. (1) Send your own email to BoundaryCommittee@lwsd.org using the one-click generator here. (2) Submit the official LWSD feedback form before December 18, 2026. (3) Post a yard sign — you can print one free from this site. (4) Show up to the January open houses and the March 22, 2027 Board meeting. (5) Ask the Board the pointed questions listed in our Action Center. Property values, safe walking routes, and neighborhood stability affect every resident, not just current parents.',
   5)
) AS seed(question, answer, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM faq_items);

INSERT INTO yard_signs (slogan, sort_order)
SELECT * FROM (VALUES
  ('Kids Over Real Estate — Save McAuliffe!', 1),
  ('130% Full Is Not a Plan — Save McAuliffe!', 2),
  ('McAuliffe Is Thriving — Don''t Close a Full School to Fill Empty Ones', 3),
  ('No Highway Busing! Save McAuliffe!', 4),
  ('McAuliffe: Not for Sale', 5),
  ('Local Kids Belong in Local Classrooms, Not on Cross-City Buses', 6),
  ('Transparency Before School Closures', 7),
  ('Our School Is Not for Sale', 8),
  ('Close a School, Hollow a Community', 9),
  ('Neighborhood Schools Are Priceless — Hands Off McAuliffe', 10),
  ('Buildings Age, Communities Endure — Don''t Cash In Our Kids', 11)
) AS seed(slogan, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM yard_signs);