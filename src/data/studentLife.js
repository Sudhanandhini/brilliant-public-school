/* ==================================================================
   STUDENTS LIFE sub-pages — one entry per item in the "Students Life"
   menu. Timings, uniform, routes and rules below are placeholders:
   replace them with the school's actual details.
   ================================================================== */

export const studentLifePages = [
  { path: '/student-life', label: 'Students Life', title: 'Students Life' },
  { path: '/student-life/school-timings', label: 'School Timings', title: 'School Timings' },
  { path: '/student-life/school-uniform', label: 'School Uniform', title: 'School Uniform' },
  { path: '/student-life/school-prayer', label: 'School Prayer', title: 'School Prayer' },
  { path: '/student-life/transport', label: 'Transport', title: 'Transport' },
  { path: '/student-life/discipline-policy', label: 'Discipline Policy', title: 'Discipline Policy' },
  { path: '/student-life/rules', label: 'Rules', title: 'Rules & Regulations' }
];

export const dayHighlights = [
  { icon: 'mic', title: 'Morning Assembly', text: 'Prayer, news, thought for the day and student presentations start every school day.' },
  { icon: 'users', title: 'House System', text: 'Four houses compete in sports, quizzes and cultural events, building team spirit and leadership.' },
  { icon: 'cap', title: 'Student Council', text: 'Elected class leaders and house captains help organise events and represent their classmates.' },
  { icon: 'trophy', title: 'Annual Events', text: 'Sports Day, Annual Day, Science Exhibition and national festivals bring the whole school together.' }
];

export const timings = {
  schedule: [
    { label: 'Primary (Classes 1 – 5)', days: 'Monday – Friday', time: '8:45 AM – 3:30 PM' },
    { label: 'Middle & Secondary (Classes 6 – 10)', days: 'Monday – Friday', time: '8:45 AM – 4:15 PM' },
    { label: 'All classes', days: 'Saturday', time: '8:45 AM – 12:45 PM' }
  ],
  day: [
    { time: '8:30 AM', item: 'Students arrive; gates open' },
    { time: '8:45 AM', item: 'Morning assembly' },
    { time: '9:05 AM', item: 'Periods 1 – 3' },
    { time: '11:05 AM', item: 'Short break' },
    { time: '11:20 AM', item: 'Periods 4 – 5' },
    { time: '12:40 PM', item: 'Lunch break' },
    { time: '1:20 PM', item: 'Periods 6 – 8' },
    { time: '3:30 PM', item: 'Primary dismissal' },
    { time: '4:15 PM', item: 'Middle & Secondary dismissal' }
  ],
  office: ['Monday – Friday: 8:30 AM – 4:30 PM', 'Saturday: 9:00 AM – 1:00 PM'],
  notes: [
    'Students must reach school by 8:35 AM. Late arrivals are recorded in the late register.',
    'Students leaving early must be collected by a parent or authorised guardian with a gate pass.',
    'Timings may change during examinations and winter months; changes are announced in the school diary.'
  ]
};

export const uniform = {
  sets: [
    {
      title: 'Regular Uniform',
      days: 'Monday, Tuesday, Thursday, Friday',
      boys: ['Sky-blue shirt with school logo', 'Navy-blue trousers (shorts up to Class 4)', 'Navy-blue belt with school buckle', 'Black shoes, navy-blue socks'],
      girls: ['Sky-blue shirt with school logo', 'Navy-blue pinafore (Classes 1 – 5) / skirt or salwar (Classes 6 – 10)', 'Navy-blue belt with school buckle', 'Black shoes, navy-blue socks']
    },
    {
      title: 'House / PT Uniform',
      days: 'Wednesday, Saturday',
      boys: ['House-colour T-shirt', 'White track pants', 'White canvas shoes, white socks'],
      girls: ['House-colour T-shirt', 'White track pants', 'White canvas shoes, white socks']
    }
  ],
  winter: 'Navy-blue V-neck sweater or school blazer (November – February).',
  notes: [
    'Uniforms must be clean, ironed and worn neatly every day.',
    'ID card must be worn at all times on campus and on the school bus.',
    'Hair should be neatly trimmed for boys and tied with navy-blue ribbons or bands for girls.',
    'Jewellery, coloured nail polish and fancy accessories are not permitted.',
    'Uniforms are available at the school store and authorised vendors.'
  ]
};

export const prayer = {
  // Replace with the school's own prayer text.
  title: 'Our School Prayer',
  lines: [
    'Lead us from darkness into light,',
    'Give us the courage to do what is right.',
    'Bless our teachers, bless our school,',
    'Help us live by kindness as our rule.',
    'Grant us wisdom, strength and grace,',
    'To make this world a better place.'
  ],
  assembly: [
    { title: 'Silence & Prayer', text: 'The day begins with a moment of silence and the school prayer.' },
    { title: 'Pledge', text: 'Students take the national pledge together.' },
    { title: 'Thought for the Day', text: 'A student shares a thought, a news headline and a word of the day.' },
    { title: 'Announcements', text: 'Notices, birthdays and achievements are shared with the school.' },
    { title: 'National Anthem', text: 'Assembly closes with the national anthem.' }
  ]
};

export const transport = {
  features: [
    { icon: 'bus', title: 'Well-maintained Buses', text: 'Regularly serviced buses with valid fitness certificates and speed governors.' },
    { icon: 'pin', title: 'GPS Tracking', text: 'Every bus is GPS-tracked so the school can monitor routes in real time.' },
    { icon: 'users', title: 'Trained Staff', text: 'Experienced drivers and a lady attendant on every bus.' },
    { icon: 'shield', title: 'Safety First', text: 'First-aid kits, fire extinguishers and emergency contact numbers on board.' }
  ],
  routes: [
    { route: 'Route 1', areas: 'Hemavathi Nagar, Vidyanagar, Ring Road' },
    { route: 'Route 2', areas: 'K.R. Puram, Santhepete, Bus Stand' },
    { route: 'Route 3', areas: 'Vijayanagar, Kuvempu Nagar, Shankarmutt Road' },
    { route: 'Route 4', areas: 'Salagame Road, Udayagiri, Channapatna' }
  ],
  rules: [
    'Transport is provided for the full academic year; fees are payable along with the term fee.',
    'Students must be at the pick-up point five minutes before the bus arrives.',
    'Young children will be handed over only to a parent or authorised guardian.',
    'Changes to pick-up or drop point require a written request to the office one week in advance.',
    'Students must stay seated and follow the instructions of the attendant at all times.'
  ]
};

export const discipline = {
  intro: 'Discipline at our school is about learning to make good choices. We focus on guiding children rather than punishing them, so that self-discipline becomes a habit.',
  principles: [
    { icon: 'shield', title: 'Respect', text: 'Respect for teachers, classmates, staff, school property and oneself.' },
    { icon: 'target', title: 'Responsibility', text: 'Being punctual, prepared and accountable for one’s own actions.' },
    { icon: 'users', title: 'Kindness', text: 'Zero tolerance for bullying, ragging or discrimination of any kind.' },
    { icon: 'compass', title: 'Honesty', text: 'Integrity in classwork, homework and examinations.' }
  ],
  steps: [
    { title: 'Verbal guidance', text: 'The class teacher speaks with the student and explains the expected behaviour.' },
    { title: 'Diary note', text: 'A note is sent home so parents are aware and can support the school.' },
    { title: 'Parent meeting', text: 'Repeated issues lead to a meeting with parents, the class teacher and the counsellor.' },
    { title: 'Principal’s action', text: 'Serious or continued misconduct is referred to the principal for appropriate action.' }
  ],
  note: 'Corporal punishment and any form of physical or mental harassment are strictly prohibited, in line with the Right to Education Act.'
};

export const rules = [
  {
    icon: 'clock',
    title: 'Attendance & Punctuality',
    items: [
      'A minimum of 75% attendance is required to appear for annual examinations.',
      'Leave must be applied for in the school diary, signed by a parent.',
      'Absence of more than three days due to illness requires a medical certificate.'
    ]
  },
  {
    icon: 'book',
    title: 'Classroom & Studies',
    items: [
      'Students must bring the school diary, textbooks and notebooks as per the timetable.',
      'Homework and assignments must be completed and submitted on time.',
      'Mobile phones and electronic gadgets are not allowed on campus.'
    ]
  },
  {
    icon: 'shield',
    title: 'Conduct & Safety',
    items: [
      'Students must not leave the campus during school hours without permission.',
      'Running, pushing or rough play in corridors and on staircases is not allowed.',
      'Damage to school property must be made good by the student concerned.'
    ]
  },
  {
    icon: 'users',
    title: 'Parents & Visitors',
    items: [
      'Parents may meet teachers only during visiting hours or by appointment.',
      'All visitors must sign in at the security desk and wear a visitor pass.',
      'Parents are requested to check and sign the school diary every day.'
    ]
  }
];
