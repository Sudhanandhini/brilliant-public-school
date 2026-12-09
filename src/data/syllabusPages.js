/* ==================================================================
   SYLLABUS sub-pages — one entry per item in the "Syllabus" menu.
   Subjects and topics follow the Karnataka State syllabus in outline;
   they are placeholders — replace them with the school's official
   syllabus. `pdf` (optional) links a downloadable syllabus file,
   e.g. '/docs/syllabus-primary.pdf' placed in /public/docs.
   ================================================================== */

export const syllabusPages = [
  { path: '/syllabus/nursery', label: 'Nursery', title: 'Nursery Syllabus' },
  { path: '/syllabus/primary', label: 'Primary', title: 'Primary Syllabus' },
  { path: '/syllabus/middle', label: 'Middle', title: 'Middle School Syllabus' },
  { path: '/syllabus/secondary', label: 'Secondary', title: 'Secondary Syllabus' }
];

export const syllabusLevels = {
  '/syllabus/nursery': {
    classes: 'Nursery · Jr.KG · Sr.KG',
    intro: 'A play-based early-years programme that builds language, number sense, motor skills and social confidence.',
    approach: ['Learning through play', 'Stories, rhymes and songs', 'Hands-on sensory activities', 'Gentle routines and habits'],
    subjects: [
      { icon: 'book', name: 'English', topics: ['Phonics and letter sounds', 'Rhymes and stories', 'Pre-writing patterns', 'Simple words and picture reading'] },
      { icon: 'book', name: 'Kannada', topics: ['Swaragalu and vyanjanagalu', 'Rhymes (shishu geethegalu)', 'Picture talk', 'Tracing letters'] },
      { icon: 'target', name: 'Numbers', topics: ['Counting 1 – 50', 'Shapes and colours', 'Big / small, more / less', 'Patterns and sorting'] },
      { icon: 'compass', name: 'General Awareness', topics: ['My body and my family', 'Fruits, vegetables and animals', 'Seasons and weather', 'Good habits and safety'] },
      { icon: 'palette', name: 'Art and craft - G K', topics: ['Colouring and finger painting', 'Clay modelling', 'Paper tearing and pasting'] },
      { icon: 'activity', name: 'Physical Development', topics: ['Free play and outdoor games', 'Dance and movement', 'Fine-motor activities'] }
    ],
    assessment: 'Continuous, observation-based assessment through activities. No formal examinations; progress cards are shared with parents each term.'
  },
  '/syllabus/primary': {
    classes: 'Classes 1 – 5',
    intro: 'Strong foundations in languages, mathematics and environmental studies, taught through activities and real-life examples.',
    approach: ['Activity-based learning (Nali-Kali approach in early classes)', 'Reading and writing fluency', 'Mental maths and problem solving', 'Projects and show-and-tell'],
    subjects: [
      { icon: 'book', name: 'Kannada (First Language (Kannada))', topics: ['Reading comprehension', 'Grammar basics', 'Poems and stories', 'Composition writing'] },
      { icon: 'book', name: 'English', topics: ['Reading and vocabulary', 'Grammar and sentence building', 'Paragraph writing', 'Listening and speaking'] },
      { icon: 'book', name: 'Hindi (from Class 1)', topics: ['Varnamala', 'Simple words and sentences', 'Short poems'] },
      { icon: 'target', name: 'Mathematics', topics: ['Numbers and place value', 'Four operations', 'Fractions and measurement', 'Geometry and data handling'] },
      { icon: 'compass', name: 'Environmental Studies', topics: ['Plants, animals and food', 'Water, air and shelter', 'Our community and helpers', 'Maps and our state'] },
      { icon: 'laptop', name: 'Computer Basics', topics: ['Parts of a computer', 'Using the mouse and keyboard', 'Paint and typing practice'] }
    ],
    assessment: 'Formative assessments (FA 1 – 4) through the year, and summative assessments (SA 1 & 2) at mid-term and year end, as per the CCE pattern.'
  },
  '/syllabus/middle': {
    classes: 'Classes 6 – 8',
    intro: 'Concepts deepen across science, mathematics and social science, with labs, projects and regular practice.',
    approach: ['Concept-based teaching', 'Lab experiments and models', 'Project work and presentations', 'Olympiad and quiz preparation'],
    subjects: [
      { icon: 'book', name: 'Languages', topics: ['Kannada, English and Hindi', 'Prose, poetry and grammar', 'Letter and essay writing'] },
      { icon: 'target', name: 'Mathematics', topics: ['Integers, fractions and decimals', 'Algebraic expressions and equations', 'Geometry and mensuration', 'Ratio, percentage and data handling'] },
      { icon: 'flask', name: 'Science', topics: ['Food, materials and their changes', 'Motion, force and light', 'Living organisms and the environment', 'Electricity and magnets'] },
      { icon: 'compass', name: 'Social Science', topics: ['History of India and Karnataka', 'Geography: earth, maps and resources', 'Civics: government and rights', 'Economics basics'] },
      { icon: 'laptop', name: 'Computer Science', topics: ['Word processing and spreadsheets', 'Presentations', 'Internet safety', 'Introduction to coding'] },
      { icon: 'activity', name: 'Physical Education & Arts', topics: ['Sports and yoga', 'Music, dance and drawing', 'Value education'] }
    ],
    assessment: 'Formative assessments, unit tests and projects through the year, with mid-term and annual summative examinations.'
  },
  '/syllabus/secondary': {
    classes: 'Classes 9 – 10',
    intro: 'Focused preparation for the Karnataka SSLC board examination, with thorough coverage of the KSEEB syllabus.',
    approach: ['Complete textbook coverage', 'Regular revision and unit tests', 'Preparatory exams with model papers', 'Career guidance and counselling'],
    subjects: [
      { icon: 'book', name: 'First Language (Kannada)', topics: ['Kannada / English', 'Prose, poetry and supplementary reading', 'Grammar and composition'] },
      { icon: 'book', name: 'Second & Third Language (Hindi)', topics: ['English / Kannada', 'Hindi', 'Comprehension, grammar and writing skills'] },
      { icon: 'target', name: 'Mathematics', topics: ['Real numbers and polynomials', 'Linear and quadratic equations', 'Trigonometry and coordinate geometry', 'Statistics and probability'] },
      { icon: 'flask', name: 'Science', topics: ['Physics: electricity, light, magnetism', 'Chemistry: reactions, acids, carbon compounds', 'Biology: life processes, heredity, environment'] },
      { icon: 'compass', name: 'Social Science', topics: ['History', 'Political Science', 'Geography', 'Economics and Business Studies'] }
    ],
    assessment: 'Internal assessment through the year (formative assessments, projects) and the SSLC board examination conducted by KSEEB in March / April.'
  }
};
