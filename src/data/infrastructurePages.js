/* ==================================================================
   INFRASTRUCTURE sub-pages — one entry per item in the "Infrastructure"
   menu. Numbers (books, systems, cameras…) and photos are placeholders:
   replace them with the school's actual details and own photos.
   ================================================================== */

import scienceLabPhoto from '../images/736925199-046f35ad-0661-4fd6-b368-50b5f26cfec3.jpeg';
import sportsPhoto from '../images/736926110-951918d6-9f5d-41ac-9263-53fb0143d26a.jpeg';
import computerLabPhoto from '../images/736926701-edfd653d-24d8-4ff8-96a3-fcfd4dceabc3.jpeg';

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const infrastructurePages = [
  { path: '/infrastructure/library', label: 'Library', title: 'Library' },
  { path: '/infrastructure/science-lab', label: 'Science Lab', title: 'Science Laboratory' },
  { path: '/infrastructure/computer-lab', label: 'Computer Lab', title: 'Computer Lab' },
  { path: '/infrastructure/sports', label: 'Sports Facilities', title: 'Sports Facilities' },
  { path: '/infrastructure/outing-excursion', label: 'Outing and Excursion', title: 'Outing and Excursion' },
  { path: '/infrastructure/medical', label: 'Medical Facility', title: 'Medical Facility' },
  { path: '/infrastructure/counselling', label: 'Guidance and Counselling Desk', title: 'Guidance and Counselling Desk' },
  { path: '/infrastructure/transportation', label: 'Transportation', title: 'Transportation' },
  { path: '/infrastructure/cctv', label: '24/7 CCTV Surveillance', title: '24/7 CCTV Surveillance' }
];

export const infrastructure = {
  '/infrastructure/library': {
    icon: 'book',
    intro: 'A quiet, well-stocked library that encourages a lifelong love of reading.',
    image: { src: U('1481627834876-b7833e8f5570'), alt: 'Bookshelves in the school library' },
    text: 'Our library offers a calm space for reading, research and reference, with books chosen for every age group from picture books to board-exam reference guides. A dedicated library period is part of every class timetable.',
    stats: [{ value: '12,000+', label: 'Books' }, { value: '40+', label: 'Periodicals' }, { value: '60', label: 'Reading seats' }],
    features: [
      { icon: 'book', title: 'Wide Collection', text: 'Fiction, non-fiction, encyclopaedias and reference books in Kannada, English and Hindi.' },
      { icon: 'monitor', title: 'Digital Resources', text: 'E-books and educational content available on library computers.' },
      { icon: 'users', title: 'Reading Programmes', text: 'Book reviews, reading challenges and storytelling sessions.' },
      { icon: 'clock', title: 'Book Lending', text: 'Students can borrow books weekly using their library card.' }
    ]
  },
  '/infrastructure/science-lab': {
    icon: 'flask',
    intro: 'Hands-on experiments that turn science lessons into real discoveries.',
    image: { src: scienceLabPhoto, alt: 'The school science laboratory with workbenches and apparatus' },
    text: 'Separate, well-equipped physics, chemistry and biology laboratories allow students to perform the experiments prescribed in the syllabus and explore their own projects under the guidance of trained lab staff.',
    stats: [{ value: '3', label: 'Laboratories' }, { value: '30', label: 'Students per batch' }, { value: '100%', label: 'Practicals covered' }],
    features: [
      { icon: 'flask', title: 'Physics Lab', text: 'Apparatus for experiments in light, electricity, magnetism and mechanics.' },
      { icon: 'flask', title: 'Chemistry Lab', text: 'Fume-safe workstations, chemicals and glassware for safe experiments.' },
      { icon: 'compass', title: 'Biology Lab', text: 'Microscopes, specimens, models and charts for life-science studies.' },
      { icon: 'shield', title: 'Safety First', text: 'Fire extinguishers, first-aid kits and safety rules displayed in every lab.' }
    ]
  },
  '/infrastructure/computer-lab': {
    icon: 'laptop',
    intro: 'Modern computers that prepare students for a digital world.',
    image: { src: computerLabPhoto, alt: 'The school computer lab with student workstations' },
    text: 'Our computer lab gives every student hands-on time at a computer, from basic skills in the primary classes to office tools, internet safety and introductory coding in the higher classes.',
    stats: [{ value: '40', label: 'Computers' }, { value: '1 : 1', label: 'Student to system' }, { value: 'Wi-Fi', label: 'Internet access' }],
    features: [
      { icon: 'laptop', title: 'Latest Systems', text: 'Up-to-date computers with licensed educational software.' },
      { icon: 'monitor', title: 'Smart Teaching', text: 'Projector and interactive panel for demonstrations.' },
      { icon: 'bulb', title: 'Coding & Robotics', text: 'Introductory programming and robotics activities for middle and high school.' },
      { icon: 'shield', title: 'Safe Browsing', text: 'Filtered internet access and supervised sessions.' }
    ]
  },
  '/infrastructure/sports': {
    icon: 'trophy',
    intro: 'Spacious grounds and trained coaches for fitness, teamwork and sporting excellence.',
    image: { src: sportsPhoto, alt: 'Students playing football on the school ground' },
    text: 'Sport is part of every student’s week. Our playground, courts and indoor games room let children try many sports, while trained physical education teachers coach teams for inter-school and district competitions.',
    stats: [{ value: '2', label: 'Acres of playground' }, { value: '10+', label: 'Sports offered' }, { value: '2', label: 'PE teachers' }],
    features: [
      { icon: 'activity', title: 'Outdoor Games', text: 'Football, cricket, kho-kho, kabaddi, volleyball and athletics track.' },
      { icon: 'target', title: 'Indoor Games', text: 'Chess, carrom and table tennis in the indoor games room.' },
      { icon: 'heart', title: 'Yoga & Fitness', text: 'Regular yoga sessions and fitness drills for all classes.' },
      { icon: 'trophy', title: 'Annual Sports Meet', text: 'House-wise competitions and prize distribution every year.' }
    ]
  },
  '/infrastructure/outing-excursion': {
    icon: 'compass',
    intro: 'Learning beyond the classroom through field trips and educational tours.',
    image: { src: U('1529156069898-49953e39b3ac'), alt: 'Students together on an outing' },
    text: 'Field trips and excursions connect classroom learning to the real world. Every trip is planned with clear learning goals, teacher supervision and parental consent.',
    stats: [{ value: '2+', label: 'Trips per year' }, { value: '1 : 15', label: 'Teacher to student' }, { value: '100%', label: 'Parent consent' }],
    features: [
      { icon: 'compass', title: 'Field Visits', text: 'Visits to farms, factories, post offices and local heritage sites like Belur and Halebidu.' },
      { icon: 'bulb', title: 'Educational Tours', text: 'Science centres, museums and planetariums for older classes.' },
      { icon: 'palette', title: 'Nature Walks', text: 'Picnics and nature walks for younger children.' },
      { icon: 'shield', title: 'Safe Travel', text: 'School buses, first-aid kit and trained staff on every trip.' }
    ]
  },
  '/infrastructure/medical': {
    icon: 'heart',
    intro: 'Prompt care and regular health check-ups for every child.',
    image: { src: U('1576091160550-2173dba999ef'), alt: 'Medical room with first-aid supplies' },
    text: 'Our medical room is equipped for first aid and minor ailments, with a trained nurse available during school hours. Parents are informed immediately in case of illness or injury.',
    stats: [{ value: '1', label: 'Medical room' }, { value: 'Full day', label: 'Nurse on duty' }, { value: 'Yearly', label: 'Health check-up' }],
    features: [
      { icon: 'heart', title: 'First Aid', text: 'Well-stocked first-aid kits in the medical room, labs, buses and sports ground.' },
      { icon: 'users', title: 'Trained Nurse', text: 'A qualified nurse attends to students throughout the school day.' },
      { icon: 'clock', title: 'Health Check-ups', text: 'Annual medical, dental and eye check-ups by visiting doctors.' },
      { icon: 'phone', title: 'Emergency Tie-up', text: 'Tie-up with a nearby hospital for quick emergency care.' }
    ]
  },
  '/infrastructure/counselling': {
    icon: 'message',
    intro: 'A safe space where students can talk, be heard and get guidance.',
    image: { src: U('1529390079861-591de354faf5'), alt: 'Students talking together' },
    text: 'Our counselling desk supports students with academic stress, emotional wellbeing, peer relationships and career choices. Conversations are confidential and parents are involved wherever helpful.',
    stats: [{ value: '1 : 1', label: 'Personal sessions' }, { value: '100%', label: 'Confidential' }, { value: 'Class 8+', label: 'Career guidance' }],
    features: [
      { icon: 'message', title: 'Personal Counselling', text: 'One-to-one sessions for students who need support or someone to talk to.' },
      { icon: 'cap', title: 'Career Guidance', text: 'Aptitude guidance and stream selection support for Classes 8 – 10.' },
      { icon: 'users', title: 'Parent Sessions', text: 'Workshops for parents on study habits, screen time and adolescence.' },
      { icon: 'shield', title: 'Life Skills', text: 'Sessions on stress management, safety and healthy habits.' }
    ]
  },
  '/infrastructure/transportation': {
    icon: 'bus',
    intro: 'Safe and reliable school buses covering major areas of Hassan.',
    image: { src: U('1544620347-c4fd4a3d5957'), alt: 'Yellow school bus' },
    text: 'Our fleet of school buses provides door-to-door pick-up and drop for students across Hassan, with trained drivers, lady attendants and GPS tracking on every bus.',
    stats: [{ value: '8', label: 'School buses' }, { value: 'GPS', label: 'Tracked fleet' }, { value: '1', label: 'Attendant per bus' }],
    features: [
      { icon: 'bus', title: 'Well-maintained Fleet', text: 'Regularly serviced buses with valid fitness certificates and speed governors.' },
      { icon: 'pin', title: 'GPS Tracking', text: 'Live tracking of every bus by the transport office.' },
      { icon: 'users', title: 'Trained Staff', text: 'Experienced drivers and a lady attendant on every bus.' },
      { icon: 'shield', title: 'Safety on Board', text: 'First-aid kit, fire extinguisher and emergency numbers on every bus.' }
    ],
    link: { to: '/student-life/transport', label: 'Routes & transport rules' }
  },
  '/infrastructure/cctv': {
    icon: 'video',
    intro: 'Round-the-clock surveillance for a safe and secure campus.',
    image: { src: U('1557597774-9d273605dfa9'), alt: 'Security camera mounted on a wall' },
    text: 'CCTV cameras cover classrooms, corridors, entrances, playgrounds and school buses. Footage is monitored by the security team and stored securely, helping us keep every child safe.',
    stats: [{ value: '60+', label: 'Cameras' }, { value: '24/7', label: 'Monitoring' }, { value: '30 days', label: 'Recording backup' }],
    features: [
      { icon: 'video', title: 'Full Coverage', text: 'Cameras in classrooms, corridors, gates, labs and the playground.' },
      { icon: 'monitor', title: 'Control Room', text: 'Live monitoring by trained security staff.' },
      { icon: 'shield', title: 'Controlled Entry', text: 'Visitor register, ID checks and gate passes at the main entrance.' },
      { icon: 'bus', title: 'Bus Cameras', text: 'CCTV in school buses for safe travel.' }
    ]
  }
};
