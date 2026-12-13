/*
# Set the petition destination and limit the public yard-sign gallery

1. Purpose
- Replaces the placeholder petition destination with the petition link supplied by the campaign organizer.
- Removes yard-sign records beyond the five supplied reference designs so the public gallery contains exactly five designs.

2. Modified data
- `site_settings`: updates the `petition_url` value.
- `yard_signs`: removes records with a `sort_order` greater than 5.
- The five requested designs remain in sort order 1 through 5.

3. Security and data safety
- No tables, columns, policies, grants, or access rules are changed.
- The yard-sign rows removed here are explicitly excluded by the user's request for exactly five designs.
*/

UPDATE public.site_settings
SET value = 'https://c.org/cRHL4tbDtC', updated_at = now()
WHERE key = 'petition_url';

DELETE FROM public.yard_signs
WHERE sort_order > 5;