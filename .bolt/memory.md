# Project memory

## Product intent & audience

- Single-page advocacy/campaign site (Vite + React + Tailwind, Supabase auth/DB) to mobilize parents against LWSD Eastlake Learning Area draft scenarios (A & B) that would close Christa McAuliffe Elementary (Sammamiff/Sammamish).
- Audience: Sammamish parents/neighbors (including without school-aged kids) acting before the Dec 18, 2026 feedback deadline.
- Core conversions: email LWSD/School Board, submit official LWSD feedback, print/download yard signs; secondary: petition signups.
- Sections: urgent alert banner, sticky nav, hero, 4-fact grid, scenarios breakdown, 3-tab Action Center (email generator / 60s podium comment timer / copyable questions), timeline with .ics downloads, yard sign gallery with print view, FAQ accordion (LWSD FAQ + Policy 6883).
- Campaign facts baked into copy: McAuliffe at 95% capacity (437/460); scenarios push receiving schools to 126–130%; key dates Dec 7–10 2026, Dec 18 deadline, Jan 28–29 2027, Feb 8 2027, Mar 22 2027, Sep 2028 implementation.

## Brand personality & voice

- Urgent, factual, community-first activist tone — "Kids Over Real Estate" framing.
- Direct and data-driven (utilization numbers, deadlines, official sources), not partisan.
- CTAs are action verbs with deadlines emphasized.

## Visual design & UX direction

- High-contrast civic palette: Deep Navy #0F2342, Urgent Crimson #C81E1E, Warm Gold #F59E0B, White #FFFFFF on soft light-gray #F8FAFC.
- Sticky top nav with anchor links; prominent crimson CTA button(s).
- Pulsing crimson highlight reserved for urgent Dec 18 deadline; hero stat tiles (437/460, 95%, 126–130%).
- Patterns: fact grid, tabbed action center, timeline cards with "Add to Calendar (.ics)", FAQ accordion, large-text teleprompter with timer.
- **Yard sign design (user-supplied references, must match exactly):** royal navy background, thin gold inset border, serif header "Save Christa McAuliffe Elementary School", tall condensed white slogan lettering with fixed line breaks, serif footer "Keep Our Neighborhood School Open". No crimson band, quotes, or extra wording. Print CSS preserves navy/gold backgrounds for full-page printing. Five exact reference slogans are live in gallery in user-specified order; remaining slogans share the same template.
- Interaction conventions: one-click copy buttons (email body, recipients, questions), mailto generation with dynamic parent inputs.

## Decisions, constraints & rationale

- All page content (banner, facts, timeline, FAQ, slogans, URLs, recipient emails) stored in Supabase and seeded via migration so organizers edit live content without code changes.
- Admin access: footer "Admin Login" (Supabase auth, authorized organizers only) → slide-out "Edit Site Content" drawer with CRUD for banner, timeline, facts, FAQs, slogans, and URL/email settings. Keep auth requirement; no credentials stored in code or memory.
- Email generator pre-addresses `BoundaryCommittee@lwsd.org`; admin-editable recipient list. Admin can upload custom sign PNGs — requires a `yard-sign-images` storage bucket (not yet created).
- Build and type checks pass; no extra UI/icon packages beyond lucide-react.

## Open questions & assumptions

- Supabase auth: has an organizer account been provisioned, and how are authorized admins designated (allow-list, role)?
- `yard-sign-images` storage bucket must be created before custom sign uploads work.
- Petition URL and yard sign ZIP/PDF link are admin-editable; current live values unverified.
- Board member emails to be added by organizers to recipient list.
- Assumes official LWSD URLs (`/realignment`, scenarios page, timeline, FAQ) remain stable.
- Responsive/mobile behavior of print views and teleprompter not yet validated on small screens.
- Whether remaining gallery slogans (beyond the five references) need custom line breaks/wording approval.