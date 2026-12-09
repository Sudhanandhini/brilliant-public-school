/* ==================================================================
   ABOUT US sub-pages — one entry per item in the "About Us" menu.
   `path` is the route, `label` the menu/sidebar text, `title` the page
   heading. Team members and messages below are placeholders: replace
   them with the school's actual details.
   ================================================================== */

export const aboutPages = [
  { path: '/about/history', label: 'About Us / History', title: 'Our History' },
  { path: '/about/vision', label: 'Vision', title: 'Our Vision' },
  { path: '/about/mission', label: 'Mission', title: 'Our Mission' },
  { path: '/about/principal-desk', label: 'Principal Desk', title: "From the Principal's Desk" },
  { path: '/about/management-message', label: 'Secretary / President / Management Message', title: 'Management Message' },
  { path: '/about/state-syllabus', label: 'State Syllabus', title: 'State Syllabus' },
  { path: '/about/facilities', label: 'Facilities', title: 'Facilities' },
  { path: '/about/achievements', label: 'Achievements', title: 'Achievements' },
  { path: '/about/teaching-staff', label: 'Team – Teaching', title: 'Teaching Staff' },
  { path: '/about/non-teaching-staff', label: 'Team – Non Teaching', title: 'Non-Teaching Staff' }
];

export const milestones = [
  { year: '2002', title: 'Foundation', text: 'Brilliant Public School began with a simple vision: to provide quality education rooted in values, discipline and care.' },
  { year: '2005', title: 'Academic Growth', text: 'The school expanded its academic offerings and strengthened teaching methods to support deeper learning and confidence.' },
  { year: '2007', title: 'Campus Development', text: 'New classrooms, labs and learner-friendly spaces were introduced to support holistic development.' },
  { year: '2012', title: 'Digital Learning', text: 'Technology-enabled teaching and blended learning created new opportunities for interactive, future-ready education.' },
  { year: '2026', title: 'Today', text: 'The school continues to grow as a trusted learning community built around character, achievement and care.' }
];

export const vision = {
  statement: 'To nurture learners who lead with wisdom and heart.',
  text: 'We aim to create an environment where children become confident thinkers, empathetic citizens and resilient achievers prepared to contribute meaningfully to society.',
  pillars: [
    { icon: 'bulb', title: 'Curious Minds', text: 'Children who ask questions, think independently and enjoy discovering how the world works.' },
    { icon: 'shield', title: 'Strong Character', text: 'Honesty, discipline and respect practised every day, in class and beyond.' },
    { icon: 'users', title: 'Caring Citizens', text: 'Young people who value community, culture and the environment they share.' },
    { icon: 'compass', title: 'Future Ready', text: 'Learners prepared for higher studies, changing technology and lifelong growth.' }
  ]
};

export const mission = {
  statement: 'To ignite curiosity, discipline and excellence in every child.',
  text: 'Through strong academics, character-building, co-curricular engagement and caring mentorship, we help students grow into purposeful and balanced individuals.',
  goals: [
    'Deliver concept-based teaching that builds deep understanding, not rote memory.',
    'Give every child individual attention through small groups and regular assessment.',
    'Provide a safe, clean and well-equipped campus where children feel at home.',
    'Encourage sports, arts and clubs so that every student finds a strength to build on.',
    'Instil values of honesty, respect and responsibility in daily school life.',
    'Work closely with parents as partners in each child’s growth.'
  ]
};

export const management = {
  name: 'Dr. Anil Kumar',
  role: 'Secretary',
  qualification: 'M.Sc., M.Ed., Ph.D.',
  heading: 'Building a School the Community Can Be Proud Of',
  paragraphs: [
    'When we founded this school, our aim was simple: to offer the children of Hassan an education that matches the best anywhere, at a school that still feels like family.',
    'Over the years our campus, faculty and facilities have grown, but that founding promise has not changed. We continue to invest in qualified teachers, modern classrooms and laboratories, and a safe environment so that every child can learn with confidence.',
    'I thank our parents for the trust they place in us, and our teachers and staff for the dedication they bring each day. Together we will keep building a school the whole community can be proud of.'
  ]
};

export const syllabus = {
  board: 'Karnataka State Board (KSEEB)',
  intro: 'We follow the syllabus prescribed by the Department of School Education, Government of Karnataka, enriched with activity-based learning, regular assessment and focused board-examination preparation.',
  languages: ['Kannada', 'English', 'Hindi'],
  stages: [
    { title: 'Primary', classes: 'Classes 1 – 5', subjects: ['Kannada', 'English', 'Hindi (from Class 1)', 'Mathematics', 'Environmental Studies', 'Computer Basics', 'Art and craft - G K'] },
    { title: 'Middle', classes: 'Classes 6 – 8', subjects: ['Kannada', 'English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Computer Science'] },
    { title: 'Secondary', classes: 'Classes 9 – 10', subjects: ['First Language (Kannada)', 'Second language (English)', 'Third Language (Hindi)', 'Mathematics', 'Science', 'Social Science'] }
  ],
  assessment: [
    { icon: 'clock', title: 'Formative Assessments', text: 'Regular class tests, projects and activities through the year.' },
    { icon: 'book', title: 'Summative Assessments', text: 'Mid-term and annual examinations as per the state calendar.' },
    { icon: 'target', title: 'Board Preparation', text: 'Preparatory exams, revision classes and model papers for Class 10.' }
  ]
};

// Placeholder staff — replace with real names, subjects and photos (photo: optional image URL).
export const teachingStaff = [
  { name: 'Mrs. Lakshmi Prasad', role: 'Vice Principal', subject: 'English', qualification: 'M.A., B.Ed.' },
  { name: 'Mr. Suresh Gowda', role: 'Senior Teacher', subject: 'Mathematics', qualification: 'M.Sc., B.Ed.' },
  { name: 'Mrs. Shwetha Rao', role: 'Senior Teacher', subject: 'Science', qualification: 'M.Sc., B.Ed.' },
  { name: 'Mr. Manjunath K.', role: 'Teacher', subject: 'Social Science', qualification: 'M.A., B.Ed.' },
  { name: 'Mrs. Kavya N.', role: 'Teacher', subject: 'Kannada', qualification: 'M.A., B.Ed.' },
  { name: 'Mrs. Rekha Sharma', role: 'Teacher', subject: 'Hindi', qualification: 'M.A., B.Ed.' },
  { name: 'Mr. Praveen Kumar', role: 'Teacher', subject: 'Computer Science', qualification: 'MCA, B.Ed.' },
  { name: 'Mr. Ravi Shankar', role: 'Physical Education', subject: 'Sports & Games', qualification: 'M.P.Ed.' }
];

export const nonTeachingStaff = [
  { name: 'Mr. Nagaraj H.', role: 'Administrative Officer', dept: 'Administration' },
  { name: 'Mrs. Pushpa M.', role: 'Office Assistant', dept: 'Front Office' },
  { name: 'Mr. Ramesh B.', role: 'Accountant', dept: 'Accounts' },
  { name: 'Mrs. Anitha S.', role: 'Librarian', dept: 'Library' },
  { name: 'Mr. Kiran J.', role: 'Lab Assistant', dept: 'Laboratories' },
  { name: 'Mrs. Sunitha R.', role: 'Nurse', dept: 'Medical Room' },
  { name: 'Mr. Mahesh T.', role: 'Transport In-charge', dept: 'Transport' },
  { name: 'Mr. Venkatesh P.', role: 'Security Supervisor', dept: 'Security' }
];
