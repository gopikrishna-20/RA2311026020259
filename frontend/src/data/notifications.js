/**
 * Seed notifications for the Campus Notifications microservice UI.
 * Read state is merged at runtime with localStorage (see notificationService).
 */
export const MOCK_NOTIFICATIONS = [
  {
    id: 'ntf-001',
    type: 'Placement',
    title: 'Amazon SDE Intern — On-campus drive',
    message:
      'Registration closes May 10. Eligibility: CGPA 7.5+, CS/IT branches. Carry updated resume and college ID.',
    createdAt: '2026-05-01T14:30:00.000Z',
    read: false,
  },
  {
    id: 'ntf-002',
    type: 'Result',
    title: 'Mid-term examination results published',
    message:
      'Semester 6 mid-term marks are available on the student portal. Revaluation requests open until May 8.',
    createdAt: '2026-05-01T11:00:00.000Z',
    read: false,
  },
  {
    id: 'ntf-003',
    type: 'Event',
    title: 'Hackathon 2026 — Registration open',
    message:
      '48-hour inter-college hackathon on campus. Teams of 3–4. Prizes and internship fast-tracks for finalists.',
    createdAt: '2026-04-30T09:15:00.000Z',
    read: true,
  },
  {
    id: 'ntf-004',
    type: 'Placement',
    title: 'Infosys off-campus batch registration',
    message:
      'Infosys is hiring for Systems Engineer roles. Apply via the placement portal before the window closes.',
    createdAt: '2026-04-29T16:45:00.000Z',
    read: false,
  },
  {
    id: 'ntf-005',
    type: 'Event',
    title: 'Career fair — Industry stalls',
    message:
      'Meet recruiters from 40+ companies at the sports complex on Saturday, 10 AM–5 PM. Business casual.',
    createdAt: '2026-04-29T08:00:00.000Z',
    read: false,
  },
  {
    id: 'ntf-006',
    type: 'Result',
    title: 'Lab internal assessment grades',
    message:
      'Computer Networks lab continuous evaluation marks uploaded. Contact TA if you see a discrepancy.',
    createdAt: '2026-04-28T13:20:00.000Z',
    read: true,
  },
  {
    id: 'ntf-007',
    type: 'Placement',
    title: 'Goldman Sachs campus webinar',
    message:
      'Exclusive session for pre-final and final year students. RSVP mandatory; link in placement notices.',
    createdAt: '2026-04-28T10:00:00.000Z',
    read: false,
  },
  {
    id: 'ntf-008',
    type: 'Event',
    title: 'Annual cultural fest — Schedule released',
    message:
      'Stage events, music band lineup, and food stalls announced. Wristband pickup from the student office.',
    createdAt: '2026-04-27T18:30:00.000Z',
    read: false,
  },
  {
    id: 'ntf-009',
    type: 'Result',
    title: 'Assignment 3 feedback available',
    message:
      'Software Engineering course — graded rubrics and comments are on Moodle. Office hours Thursday 3–5 PM.',
    createdAt: '2026-04-27T07:45:00.000Z',
    read: true,
  },
  {
    id: 'ntf-010',
    type: 'Placement',
    title: 'TCS Ninja profile verification',
    message:
      'Students shortlisted must complete digital profile verification within 72 hours to remain eligible.',
    createdAt: '2026-04-26T15:10:00.000Z',
    read: false,
  },
  {
    id: 'ntf-011',
    type: 'Event',
    title: 'Guest lecture: AI in healthcare',
    message:
      'Dr. Neha Sharma (AIIMS collaboration). Auditorium A, May 3, 4 PM. Attendance optional but recommended.',
    createdAt: '2026-04-26T12:00:00.000Z',
    read: true,
  },
  {
    id: 'ntf-012',
    type: 'Result',
    title: 'Quiz 2 statistics and solutions',
    message:
      'Database Systems — mean score 62%. Solutions PDF posted. Retake not offered except documented medical.',
    createdAt: '2026-04-25T19:00:00.000Z',
    read: false,
  },
  {
    id: 'ntf-013',
    type: 'Placement',
    title: 'Startup internship fair — May cohort',
    message:
      'Early-stage startups hiring interns for summer. Remote-friendly roles available; portfolio required.',
    createdAt: '2026-04-25T08:30:00.000Z',
    read: false,
  },
  {
    id: 'ntf-014',
    type: 'Event',
    title: 'Sports day — House allocations',
    message:
      'Team lists for athletics and cricket posted on the notice board. Practice slots booking opens Monday.',
    createdAt: '2026-04-24T14:00:00.000Z',
    read: true,
  },
  {
    id: 'ntf-015',
    type: 'Placement',
    title: 'Microsoft Engage program — timeline',
    message:
      'Official timeline and eligibility for Engage 2026. Final years may apply as per company guidelines.',
    createdAt: '2026-04-24T09:30:00.000Z',
    read: false,
  },
  {
    id: 'ntf-016',
    type: 'Result',
    title: 'Project phase-1 evaluation slots',
    message:
      'Capstone demos scheduled May 5–7. Slot preferences due April 30. Rubric attached to the course page.',
    createdAt: '2026-04-23T16:00:00.000Z',
    read: false,
  },
  {
    id: 'ntf-017',
    type: 'Event',
    title: 'Blood donation camp',
    message:
      'Red Cross mobile unit on campus May 4. Pre-registration link shared via wellness committee email.',
    createdAt: '2026-04-23T10:15:00.000Z',
    read: true,
  },
  {
    id: 'ntf-018',
    type: 'Placement',
    title: 'Deloitte audit internship — PPT',
    message:
      'Pre-placement talk in Seminar Hall 2, May 6, 5 PM. Dress code formal. Shortlisting criteria discussed.',
    createdAt: '2026-04-22T11:50:00.000Z',
    read: false,
  },
  {
    id: 'ntf-019',
    type: 'Result',
    title: 'End-semester exam timetable draft',
    message:
      'Draft timetable for Semester 6. Conflicts to be reported to the exam cell by May 2 with proof.',
    createdAt: '2026-04-21T13:40:00.000Z',
    read: false,
  },
  {
    id: 'ntf-020',
    type: 'Event',
    title: 'IEEE chapter — workshop on embedded systems',
    message:
      'Hands-on STM32 session. Limited seats; first-come via chapter form. Kit deposit refundable.',
    createdAt: '2026-04-20T17:00:00.000Z',
    read: true,
  },
  {
    id: 'ntf-021',
    type: 'Placement',
    title: 'Referral drive — Product companies',
    message:
      'Alumni referral window for product roles. Submit referrals through the placement portal referral tab.',
    createdAt: '2026-04-19T08:00:00.000Z',
    read: false,
  },
  {
    id: 'ntf-022',
    type: 'Event',
    title: 'Library — extended hours during exams',
    message:
      'Central library open until midnight May 10–24. Group study rooms must be booked via the library app.',
    createdAt: '2026-04-18T06:00:00.000Z',
    read: true,
  },
];
