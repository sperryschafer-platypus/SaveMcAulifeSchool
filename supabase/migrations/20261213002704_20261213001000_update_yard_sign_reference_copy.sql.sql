/*
# Align the first five yard signs with the supplied reference designs

1. Purpose
- Updates the first five public yard-sign messages so the gallery matches the five supplied reference designs.
- The existing sign records, ordering, custom image fields, and administrator controls remain unchanged.

2. Updated content
- Sort order 1: Don't Close a Full School to Fill an Empty One.
- Sort order 2: Local Kids Belong in Local Classrooms, Not on Cross-City Buses.
- Sort order 3: Buildings Age, Communities Endure, Don't Cash In Our Kids.
- Sort order 4: No Highway Busing! Save McAuliffe!
- Sort order 5: 130% Full Is Not a Plan Save McAuliffe!

3. Security and data safety
- No tables, columns, policies, grants, or access rules are changed.
- No rows are deleted. Only the slogan text for the five requested designs is updated.
*/

UPDATE public.yard_signs
SET slogan = CASE sort_order
  WHEN 1 THEN 'Don''t Close a Full School to Fill an Empty One'
  WHEN 2 THEN 'Local Kids Belong in Local Classrooms, Not on Cross-City Buses'
  WHEN 3 THEN 'Buildings Age, Communities Endure, Don''t Cash In Our Kids'
  WHEN 4 THEN 'No Highway Busing! Save McAuliffe!'
  WHEN 5 THEN '130% Full Is Not a Plan Save McAuliffe!'
  ELSE slogan
END
WHERE sort_order BETWEEN 1 AND 5;