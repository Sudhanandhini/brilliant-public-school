/* ==================================================================
   ACADEMICS sub-pages — one entry per item in the "Academics" menu.
   Holiday dates, media items and events below are placeholders:
   replace them with the school's official calendar and news.
   ================================================================== */

export const academicsPages = [
  { path: '/academics/holiday-list', label: 'Holiday List', title: 'Holiday List' },
  { path: '/academics/news-and-media', label: 'News and Media', title: 'News and Media' },
  { path: '/academics/activities', label: 'Activities', title: 'Academic Activities' }
];

// Festival dates are tentative and follow the Government of Karnataka notification.
export const holidays = {
  session: '2026–27',
  list: [
    { date: '2026-08-15', name: 'Independence Day' },
    { date: '2026-09-14', name: 'Ganesh Chaturthi' },
    { date: '2026-10-02', name: 'Gandhi Jayanti' },
    { date: '2026-11-01', name: 'Kannada Rajyotsava' },
    { date: '2026-11-08', name: 'Deepavali' },
    { date: '2026-12-25', name: 'Christmas' },
    { date: '2027-01-14', name: 'Makara Sankranti' },
    { date: '2027-01-26', name: 'Republic Day' },
    { date: '2027-05-01', name: 'May Day' }
  ],
  vacations: [
    { name: 'Dasara Vacation', from: '2026-10-03', to: '2026-10-18' },
    { name: 'Christmas Break', from: '2026-12-24', to: '2026-12-27' },
    { name: 'Summer Vacation', from: '2027-04-11', to: '2027-05-31' }
  ],
  notes: [
    'Holidays for festivals may change as per the Government of Karnataka notification; changes will be announced in the school diary.',
    'Second Saturdays are holidays for all classes.',
    'Unexpected holidays (rain, local events) will be informed by SMS / WhatsApp to parents.'
  ]
};

export const media = [
  { type: 'Press', date: '2026-06-12', title: 'Brilliant Public School records 100% result in SSLC examinations', source: 'Local newspaper' },
  { type: 'Video', date: '2026-02-20', title: 'Annual Day 2026 highlights', source: 'School YouTube channel' },
  { type: 'Press', date: '2026-01-27', title: 'Students win at district-level science exhibition', source: 'Local newspaper' },
  { type: 'Photo', date: '2025-11-01', title: 'Kannada Rajyotsava celebrations on campus', source: 'School gallery' }
];

export const academicActivities = [
  { icon: 'flask', title: 'Science Exhibition', text: 'Students design working models and experiments, presented to parents and guests every year.' },
  { icon: 'target', title: 'Olympiads', text: 'Preparation and registration for Science, Maths, English and GK Olympiads.' },
  { icon: 'mic', title: 'Quiz & Debate', text: 'Inter-house quizzes, debates and elocution build knowledge and confident speaking.' },
  { icon: 'book', title: 'Reading Programme', text: 'Library periods, book reviews and reading challenges for every class.' },
  { icon: 'compass', title: 'Field Trips', text: 'Educational visits to museums, factories, farms and heritage sites around Hassan.' },
  { icon: 'laptop', title: 'Computer Literacy', text: 'Hands-on lab sessions in typing, office tools, internet safety and basic coding.' }
];

export const events = [
  { month: 'June', items: ['School reopening', 'World Environment Day', 'International Yoga Day'] },
  { month: 'August', items: ['Independence Day', 'Inter-house quiz'] },
  { month: 'September', items: ["Teachers' Day", 'Mid-term examinations'] },
  { month: 'November', items: ['Kannada Rajyotsava', "Children's Day", 'Science exhibition'] },
  { month: 'December', items: ['Annual Sports Meet', 'Educational tour'] },
  { month: 'January', items: ['Republic Day', 'Annual Day'] },
  { month: 'March', items: ['Annual examinations', 'Results & PTM'] }
];
