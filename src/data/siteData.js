/* ==================================================================
   SITE CONTENT — edit this one file to rebrand the website.
   Images: replace Unsplash URLs with your own, e.g. '/images/hero.jpg'
   (place files in /public/images). Unsplash URLs are auto-resized.
   ================================================================== */

import { aboutPages } from './aboutPages';
import { studentLifePages } from './studentLife';
import { admissionPages } from './admission';
import { academicsPages } from './academicsPages';
import { galleryPages } from './galleryPages';
import { syllabusPages } from './syllabusPages';
import { infrastructurePages } from './infrastructurePages';
import { helpDeskPages } from './helpDesk';
import { bannerPhotos } from './bannerImages';
import kidsWriting from '../images/719858120-30d5fee4-0341-441e-afe5-3069dcd79a7c.jpeg';
import studentsAtTable from '../images/719867381-df27ae57-6cf9-417a-9894-7ef22b054e7e.jpeg';
import studentsGroup from '../images/719858119-6326adaa-67ce-444a-b8a6-6c3fabbcc9e1.jpeg';
import classroom from '../images/719858122-0b83dd9c-a2eb-47be-92cc-e1aec47e5686.jpeg';
import kidsBlocks from '../images/719858123-72dcb0c7-75f1-43a2-9487-b49c18c6f74a.jpeg';
import scienceLabPhoto from '../images/736925199-046f35ad-0661-4fd6-b368-50b5f26cfec3.jpeg';
import sportsPhoto from '../images/736926110-951918d6-9f5d-41ac-9263-53fb0143d26a.jpeg';
import subBanner from '../images/sub-banner.jpeg';
import computerLabPhoto from '../images/736926701-edfd653d-24d8-4ff8-96a3-fcfd4dceabc3.jpeg';

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const school = {
  name: 'Brilliant Public School',
  tagline: 'Learn • Lead • Inspire',
  established: 2002, // founding year
  years: 24, // years of service shown across the site ("24+ Years")
  session: '2026–27',
  phone: '+91 94482 20421',
  phoneHref: 'tel:+919448220421',
  email: 'brilliantpublicschool@gmail.com',
  address: 'Near Ring Road, Hemavathi Nagar, Last Stage, Hassan – 573201',
  shortLocation: 'Hemavathi Nagar, Hassan',
  hours: ['Monday – Friday: 8:45 AM – 5:00 PM'],
  mapEmbed: 'https://maps.google.com/maps?q=Brilliant%20Public%20School%20Hemavathi%20Nagar%20Hassan&z=15&output=embed',
  social: { facebook: '#', instagram: '#', youtube: '#' },
  // POST target for the enquiry form (JSON). Leave empty for demo mode.
  enquiryEndpoint: '',
  // POST target for the feedback form (JSON). Leave empty for demo mode.
  feedbackEndpoint: ''
};

/* Main menu (from the website flowchart). `id` is the section the top item
   scrolls to and is highlighted for; `spy` lists extra sections that also
   highlight it. Sub-items point at the closest existing section until their
   own pages are built — change `href` once they exist. */
const sub = (label, href) => ({ label, href });

export const navMenu = [
  { id: 'home', href: '/', label: 'Home' },
  {
    id: 'about', href: '/about/history', label: 'About Us', spy: ['principal'],
    children: aboutPages.map((p) => sub(p.label, p.path))
  },
  {
    id: 'activities', href: '/student-life', label: 'Students Life',
    children: studentLifePages.map((p) => sub(p.label, p.path))
  },
  {
    id: 'admissions', href: '/admission', label: 'Admission',
    children: admissionPages.map((p) => sub(p.label, p.path))
  },
  {
    id: 'academics', href: '/academics', label: 'Academics',
    children: academicsPages.map((p) => sub(p.label, p.path))
  },
  {
    id: 'gallery', href: '/gallery', label: 'Gallery',
    children: galleryPages.map((p) => sub(p.label, p.path))
  },
  {
    id: 'syllabus', href: '/syllabus', label: 'Syllabus',
    children: syllabusPages.map((p) => sub(p.label, p.path))
  },
  {
    id: 'facilities', href: '/infrastructure', label: 'Infrastructure',
    children: infrastructurePages.map((p) => sub(p.label, p.path))
  },
 
  { id: 'notice-board', href: '#activities', label: 'Notice Board' },
  {
    id: 'profile', href: '#about', label: 'Profile',
    children: [sub('Mandatory Disclosure', '#about')]
  },
   {
    id: 'contact', href: '/help-desk', label: 'Help Desk',
    children: helpDeskPages.map((p) => sub(p.label, p.path))
  },
];

export const images = {
  // Home-page hero slider: every photo in src/images (see bannerImages.js)
  heroSlides: bannerPhotos.map((src) => ({ src, alt: 'Students of Brilliant Public School' })),
  aboutSlides: [
    { src: classroom, alt: 'Bright, colourful classroom with rows of desks' },
    { src: kidsBlocks, alt: 'Young children building with colourful blocks' },
    { src: studentsAtTable, alt: 'Students reading together in class' }
  ],
  principal: { src: '', alt: 'Portrait of the principal' },
  admissions: { src: U('1503454537195-1dcabb73ffb9'), alt: 'Young children playing together' }
};

export const principal = {
  name: 'Dr. Anil Kumar',
  title: 'Secretary',
  qualification: 'M.Sc., M.Ed., Ph.D.'
};

export const academics = [
  {
    roman: 'I',
    title: 'Primary School',
    classes: 'Nursery –  Classes 5',
    intro: 'A warm, structured start where children build confident foundations in language, numbers and curiosity.',
    points: ['Strong foundations', 'Curiosity-led inquiry', 'Reading & communication', 'Creative learning', 'Social development'],
    image: { src: kidsWriting, alt: 'Primary children colouring in their workbooks' }
  },
  {
    roman: 'II',
    title: 'Middle School',
    classes: 'Classes 6 – 8',
    intro: 'Concepts deepen. Students learn to question, reason and apply ideas through hands-on work.',
    points: ['Concept-based learning', 'Critical thinking', 'Technology integration', 'Practical learning', 'Confidence building'],
    image: { src: studentsAtTable, alt: 'Students in school uniform reading together at a table' }
  },
  {
    roman: 'III',
    title: 'Secondary School',
    classes: 'Classes 9 – 10',
    intro: 'Focused preparation for board examinations alongside guidance for the choices that follow.',
    points: ['Board examination preparation', 'Subject mastery', 'Career awareness', 'Problem solving', 'Competitive readiness'],
    image: { src: studentsGroup, alt: 'Group of students in school uniform holding their books' }
  }
];

export const features = [
  { icon: 'cap', title: 'Academic Excellence', text: 'Consistent board results built on rigorous teaching, regular assessment and individual attention.' },
  { icon: 'users', title: 'Experienced Faculty', text: 'Qualified teachers who mentor as much as they teach, supported by ongoing professional training.' },
  { icon: 'shield', title: 'Safe & Secure Campus', text: 'CCTV coverage, trained staff, controlled entry and a nurse on duty throughout the school day.' },
  { icon: 'compass', title: 'Holistic Development', text: 'Values, leadership and emotional wellbeing are woven into everyday school life.' },
  { icon: 'monitor', title: 'Modern Learning Facilities', text: 'Smart classrooms, well-equipped laboratories and a library that invites reading.' },
  { icon: 'trophy', title: 'Sports & Extracurriculars', text: 'Coached sports, performing arts and clubs that let every child find their strength.' }
];

export const steps = [
  { n: '01', icon: 'compass', title: 'Discover', text: 'Children explore questions that spark genuine curiosity.' },
  { n: '02', icon: 'book', title: 'Learn', text: 'Clear teaching builds deep understanding of core concepts.' },
  { n: '03', icon: 'flask', title: 'Explore', text: 'Labs, projects and field visits connect ideas to the real world.' },
  { n: '04', icon: 'palette', title: 'Create', text: 'Students express learning through writing, art and innovation.' },
  { n: '05', icon: 'trophy', title: 'Lead', text: 'Responsibility and service shape confident young leaders.' }
];

export const facilities = [
  { title: 'Smart Classrooms', icon: 'monitor', text: 'Interactive panels and digital resources in every classroom.', image: { src: classroom, alt: 'A bright classroom at the school' } },
  { title: 'Science Laboratories', icon: 'flask', text: 'Separate physics, chemistry and biology labs for hands-on experiments.', image: { src: scienceLabPhoto, alt: 'The school science laboratory' } },
  { title: 'Computer Lab', icon: 'laptop', text: 'Modern systems for coding, digital literacy and research.', image: { src: computerLabPhoto, alt: 'The school computer lab' } },
  { title: 'Library', icon: 'book', text: 'Over 12,000 books, periodicals and a quiet reading hall.', image: { src: U('1481627834876-b7833e8f5570'), alt: 'School library shelves' } },
  { title: 'Sports Ground', icon: 'trophy', text: 'Football field, cricket pitch, athletics track and courts.', image: { src: sportsPhoto, alt: 'Students playing football on the school ground' } },
  { title: 'Auditorium', icon: 'mic', text: 'A 600-seat hall for assemblies, performances and events.', image: { src: U('1507676184212-d03ab07a01bf'), alt: 'School auditorium' } },
  { title: 'Transportation', icon: 'bus', text: 'GPS-tracked buses with attendants covering major routes.', image: { src: U('1544620347-c4fd4a3d5957'), alt: 'School bus' } },
  { title: 'Safe Campus', icon: 'shield', text: 'Secure perimeter, CCTV, visitor management and medical care.', image: { src: U('1541339907198-e08756dedf3f'), alt: 'School campus building' } }
];

export const activities = [
  {
    title: 'Sports',
    icon: 'activity',
    summary: 'Coached training that builds fitness, discipline and team spirit.',
    items: ['Football', 'Cricket', 'Athletics', 'Basketball', 'Chess', 'Table tennis', 'Yoga'],
    image: { src: sportsPhoto, alt: 'Students playing football on the school ground' }
  },
  {
    title: 'Arts & Culture',
    icon: 'palette',
    summary: 'A stage for every voice, from the classroom to the annual day.',
    items: ['Music', 'Dance', 'Painting', 'Theatre', 'Cultural festivals'],
    image: { src: U('1513364776144-60967b0f800f'), alt: 'Painting and art supplies' }
  },
  {
    title: 'Clubs & Activities',
    icon: 'bulb',
    summary: 'Student-led clubs where interests turn into lasting passions.',
    items: ['Literary club', 'Science club', 'Eco club', 'Technology & robotics', 'Leadership programme'],
    image: { src: U('1488190211105-8b0e65b80b4e'), alt: 'Student writing in a notebook' }
  },
  {
    title: 'Life Skills',
    icon: 'users',
    summary: 'The habits that matter long after school: speaking, collaborating and taking responsibility.',
    items: ['Communication', 'Teamwork', 'Leadership', 'Responsibility', 'Confidence'],
    image: { src: subBanner, alt: 'Students sitting together, arms around each other' }
  }
];

export const stats = [
  { end: school.years, suffix: '+', label: 'Years of Educational Excellence' },
  { end: 1000, suffix: '+', label: 'Students' },
  { end: 50, suffix: '+', label: 'Experienced Educators' },
  { end: 95, suffix: '%+', label: 'Academic Achievement' }
];

// Placeholder achievements — replace with the school's actual records.
export const achievements = [
  {
    icon: 'cap',
    title: 'Academic',
    items: [
      { year: '2025', text: '100% pass in Class 10 Board Examinations' },
      { year: '2025', text: '42 students scored above 90% aggregate' },
      { year: '2024', text: 'District topper in Mathematics and Science' }
    ]
  },
  {
    icon: 'activity',
    title: 'Sports',
    items: [
      { year: '2025', text: 'Inter-school football champions, U-14' },
      { year: '2024', text: 'State-level gold in 400 m athletics' },
      { year: '2024', text: 'Zonal runners-up in basketball' }
    ]
  },
  {
    icon: 'palette',
    title: 'Cultural',
    items: [
      { year: '2025', text: 'First prize, inter-school drama festival' },
      { year: '2024', text: 'Choir selected for state youth festival' },
      { year: '2024', text: 'Best school award, city art exhibition' }
    ]
  },
  {
    icon: 'target',
    title: 'Olympiads & Competitions',
    items: [
      { year: '2025', text: '18 students qualified for Olympiad level 2' },
      { year: '2025', text: 'National finalists, school robotics challenge' },
      { year: '2024', text: 'Gold medals in International Maths Olympiad' }
    ]
  }
];

export const galleryCategories = ['Campus', 'Classrooms', 'Sports', 'Events', 'Cultural Programs', 'Celebrations'];

// shape: 'big' | 'tall' | 'wide' | 'sq'. This order fills a 4-column grid evenly (5 rows).
export const gallery = [
  { src: kidsWriting, alt: 'Students writing during a classroom lesson', cat: 'Classrooms', shape: 'big' },
  { src: sportsPhoto, alt: 'Students playing football on the school ground', cat: 'Sports', shape: 'sq' },
  { src: U('1511671782779-c97d3d27a1d4'), alt: 'Music performance', cat: 'Cultural Programs', shape: 'tall' },
  { src: computerLabPhoto, alt: 'The school computer lab', cat: 'Campus', shape: 'sq' },
  { src: U('1531415074968-036ba1b575da'), alt: 'Cricket on the school ground', cat: 'Sports', shape: 'tall' },
  { src: U('1492684223066-81342ee5ff30'), alt: 'Annual day celebrations', cat: 'Events', shape: 'wide' },
  { src: U('1524178232363-1fb2b075b655'), alt: 'Seminar in the school hall', cat: 'Events', shape: 'tall' },
  { src: U('1533227268428-f9ed0900fb3b'), alt: 'Festival celebration', cat: 'Celebrations', shape: 'sq' },
  { src: studentsAtTable, alt: 'Students working together in class', cat: 'Classrooms', shape: 'sq' },
  { src: scienceLabPhoto, alt: 'The school science laboratory', cat: 'Campus', shape: 'wide' },
  { src: U('1503095396549-807759245b35'), alt: 'Theatre performance on stage', cat: 'Cultural Programs', shape: 'sq' },
  { src: U('1523580494863-6f3031224c94'), alt: 'Graduation celebration', cat: 'Celebrations', shape: 'sq' }
];

export const testimonials = [
  {
    type: 'Parent',
    quote: 'An environment where our child has grown academically, socially and personally. The teachers know her well, and it shows in her confidence.',
    name: 'Kavitha Ramesh',
    role: 'Parent of a Class 6 student',
    avatar: U('1438761681033-6461ffad8d80')
  },
  {
    type: 'Student',
    quote: 'Our teachers push us to ask questions instead of memorising answers. The science club made me want to become an engineer.',
    name: 'Aditya Nair',
    role: 'Student, Class 9',
    avatar: U('1500648767791-00dcc994a43e')
  },
  {
    type: 'Alumni',
    quote: 'The discipline and values I learnt here carried me through university and into my career. I still call my Class 10 teacher for advice.',
    name: 'Sneha Kulkarni',
    role: 'Alumna, Batch of 2014',
    avatar: U('1494790108377-be9c29b29330')
  },
  {
    type: 'Parent',
    quote: 'We moved from another city and worried about the transition. Within weeks our son had friends, a place on the football team and a love for reading.',
    name: 'Rajesh Menon',
    role: 'Parent of a Class 4 student',
    avatar: U('1507003211169-0a1dd7228f2d')
  },
  {
    type: 'Student',
    quote: 'Leading the morning assembly was terrifying the first time. Now I enjoy speaking in front of the whole school.',
    name: 'Ananya Shetty',
    role: 'Student, Class 8',
    avatar: U('1534528741775-53994a69daeb')
  },
  {
    type: 'Alumni',
    quote: 'Brilliant Public School taught me that character matters as much as marks. That lesson has opened more doors than any certificate.',
    name: 'Karthik Iyer',
    role: 'Alumnus, Batch of 2010',
    avatar: U('1506794778202-cad84cf45f1d')
  }
];

// Latest news ticker (newest first). link can point to a section, PDF or page.
export const news = [
  { date: '2026-09-28', category: 'Admissions', title: 'Admissions for 2026–27 are open for Classes 1 to 10. Collect forms from the office.', link: '#contact' },
  { date: '2026-09-22', category: 'Academics', title: 'Mid-term examination timetable for Classes 6 to 10 published.', link: '#' },
  { date: '2026-09-15', category: 'Sports', title: 'Annual Sports Meet on 18 October at the school ground.', link: '#' },
  { date: '2026-09-10', category: 'Achievement', title: 'Our athletes win six medals at the district athletics meet.', link: '#achievements' },
  { date: '2026-09-05', category: 'Events', title: "Teachers' Day celebrated with a student-led assembly.", link: '#gallery' },
  { date: '2026-08-29', category: 'Notice', title: 'Parent–teacher meeting for Classes 1 to 5 on Saturday, 10 October.', link: '#' },
  { date: '2026-08-15', category: 'Events', title: 'Independence Day flag hoisting and cultural programme.', link: '#gallery' },
  { date: '2026-08-08', category: 'Olympiad', title: 'Registrations open for the Science and Maths Olympiads.', link: '#' }
];

export const admissionSteps = [
  { title: 'Enquiry', text: 'Fill in the enquiry form or call the admissions office.' },
  { title: 'Campus Visit', text: 'Tour the campus and meet our academic team.' },
  { title: 'Interaction', text: 'A friendly interaction with the student and parents.' },
  { title: 'Admission', text: 'Submit documents and confirm the seat.' }
];
