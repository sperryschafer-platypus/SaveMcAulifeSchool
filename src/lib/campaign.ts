export function buildEmailBody(name: string, neighborhood: string, note: string): string {
  const place = neighborhood.trim() ? ` in the ${neighborhood.trim()} neighborhood` : '';
  const custom = note.trim() ? `\n${note.trim()}\n` : '';
  return `Dear Boundary Committee Members and LWSD School Board,

I am writing as a parent${place} to urge you to remove school closure from the Eastlake Learning Area draft scenarios and keep Christa McAuliffe Elementary open.

McAuliffe is not an under-enrolled school. LWSD's own August/December 2026 enrollment data shows McAuliffe at 95% utilization — 437 students in a 460-seat building. Closing a thriving, full neighborhood school contradicts the stated purpose of the realignment process: addressing declining enrollment.

The draft Eastlake Learning Area scenarios (Scenarios A & B) make the problem worse, not better. Merging the McAuliffe/Smith boundaries and shifting students into neighboring buildings pushes receiving schools to 126%–130% of capacity — for example, 627 students in a 483-capacity building. That means art rooms, music rooms, counseling offices, and special education service space converted to regular classrooms. That is not a plan; it is overcrowding by design.

Our K–5 students would also face longer daily bus rides, including cross-city shifts toward Dickinson Elementary across learning-area lines. Young children should not spend their day on buses on major highways to backfill empty seats elsewhere.

Finally, McAuliffe anchors one of Sammamish's oldest and most established neighborhoods, where new homes are still being actively built today. Public school land, once sold, is gone forever. Please account for permitted new residential construction before declaring a school surplus, and provide a transparent renovation-versus-sale cost breakdown before any closure moves forward.
${custom}
I ask the Boundary Committee and the Board to: (1) keep McAuliffe Elementary open, (2) reject the closure option in Scenarios A & B, (3) publish a renovation-vs.-sale cost analysis, and (4) include Sammamish's ongoing housing growth in long-term capacity planning.

Sincerely,
${name.trim() || 'A concerned LWSD parent'}`;
}

export function mailtoLink(recipients: string, subject: string, body: string): string {
  const to = recipients
    .split(/[,;\s]+/)
    .map((e) => e.trim())
    .filter(Boolean)
    .join(',');
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const EMAIL_SUBJECT = 'Keep Christa McAuliffe Elementary Open — Eastlake Learning Area Scenarios A & B';

export const COMMENT_SCRIPT = `Good evening. My name is [NAME], and I am a parent of a student at Christa McAuliffe Elementary in Sammamish.

I am here to ask you to remove the school-closure option from the Eastlake Learning Area scenarios.

McAuliffe is at 95 percent capacity — 437 students in a 460-seat building, per the district's own data. Closing a full school does not address declining enrollment; it rewards it.

Under Scenarios A and B, receiving schools jump to 126 to 130 percent of capacity. That is 627 children in a building built for 483. Art, music, counseling, and special education spaces disappear. Kindergarteners face long bus rides across major highways and city lines.

And once McAuliffe's land is sold, it is gone forever — in a neighborhood where new homes are being built right now.

Please reject Scenarios A and B, keep McAuliffe open, and give this community a transparent renovation-versus-sale analysis before March 22. Our kids' classrooms should not be traded for real estate.

Thank you.`;

export interface QuestionCategory {
  title: string;
  questions: string[];
}

export const POINTED_QUESTIONS: QuestionCategory[] = [
  {
    title: 'Financial & Land Value',
    questions: [
      'What is the complete renovation cost estimate for McAuliffe Elementary compared to the projected proceeds from selling the site — and what is the total cost to taxpayers of each option over 20 years?',
      'Has the district appraised the McAuliffe site? If so, what is the appraised land value, and who has reviewed that valuation?',
      'What are the projected transportation cost increases from longer bus routes in Scenarios A & B, and how many years until those costs exceed the savings from closing a school?',
      'Will LWSD commit publicly to publishing a renovation-versus-sale cost breakdown before the March 22, 2027 Board recommendation?',
    ],
  },
  {
    title: 'Capacity & Overcrowding (130% Utilization)',
    questions: [
      'How does closing a school at 95% utilization (437 of 460 seats) advance the stated goal of addressing declining enrollment?',
      'At 126%–130% utilization, exactly which rooms at receiving schools lose their current function — and where will art, music, counseling, and special education services be delivered instead?',
      'What is the district\'s plan for the 627-students-in-483-seats building: how many portable classrooms, at what cost, and for how long?',
      'What class-size and program guarantees will LWSD make in writing to families assigned to receiving schools at over 125% utilization?',
    ],
  },
  {
    title: 'Transportation & Highway Commutes',
    questions: [
      'What is the average and longest bus ride time for K–5 students under Scenarios A & B, and how many students would ride more than 30 minutes each way?',
      'Which routes cross State Route 202, State Route 520, or Avondale Road, and what additional safety measures and crossing guards will be funded?',
      'Why are Sammamish students being shifted toward Dickinson Elementary across learning-area lines, and what is the total daily student-miles traveled under each scenario?',
      'What is the walking-route distance and safety rating for displaced McAuliffe students at each receiving school?',
    ],
  },
  {
    title: 'Sammamish Housing Growth & Long-Term Demand',
    questions: [
      'How many permitted but not-yet-built residential units are inside the McAuliffe attendance area, and how many projected students do they represent at build-out?',
      'Does the district\'s 10-year enrollment forecast include the City of Sammamish\'s active housing permits and comprehensive-plan growth targets for the McAuliffe area? If not, why not?',
      'If a school is closed and its land sold, what is the district\'s plan to house students from new construction in this area for the next 50 years?',
      'Will LWSD hold a public work session on Sammamish-specific growth before any final recommendation on March 22, 2027?',
    ],
  },
];
