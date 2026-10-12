/* ==================================================================
   ADMISSION sub-pages — one entry per item in the "Admission" menu.
   Dates, fees, age limits and documents below are placeholders:
   replace them with the school's actual details.
   ================================================================== */

export const admissionPages = [
  { path: '/admission', label: 'Admission Procedure and Terms & Conditions', title: 'Admission Procedure' },
  { path: '/admission/nursery-jr-kg', label: 'Admission Open – Nursery & Jr.KG 2027–28', title: 'Admission Open – Nursery & Jr.KG' }
];

export const procedure = {
  intro: 'Admissions are open for Classes 1 to 10, subject to the availability of seats. Our admission process is simple and transparent.',
  steps: [
    { title: 'Enquiry', text: 'Visit the school office, call the admissions helpline or send an enquiry through the contact form.' },
    { title: 'Collect & Fill the Form', text: 'Collect the application form from the school office and fill it in completely.' },
    { title: 'Submit Documents', text: 'Submit the completed form along with the required documents and the registration fee.' },
    { title: 'Interaction / Assessment', text: 'A friendly interaction for younger children, and a simple written assessment for Classes 2 and above.' },
    { title: 'Confirmation', text: 'Selected students are informed by the office. Pay the fees within the given date to confirm the seat.' }
  ],
  documents: [
    'Birth certificate (original for verification, plus one photocopy)',
    'Transfer Certificate (TC) from the previous school',
    'Report card / marks card of the previous class',
    'Aadhaar card of the student and parents (photocopy)',
    'Four recent passport-size photographs of the student',
    'Caste / income certificate, if applicable',
    'SATS number (Students Achievement Tracking System) for students from Karnataka schools'
  ],
  ageCriteria: [
    { cls: 'Class 1', age: '6 years as on 1 June of the admission year' },
    { cls: 'Classes 2 – 10', age: 'Based on the Transfer Certificate and age-appropriate class' }
  ],
  terms: [
    'Admission is confirmed only after all documents are verified and the fees are paid.',
    'The registration fee is non-refundable and does not guarantee admission.',
    'Fees once paid will not be refunded, except the caution deposit, which is refunded on withdrawal as per school policy.',
    'Fees must be paid on or before the due date each term; a late fee applies after the due date.',
    'Students must follow the school rules, uniform code and discipline policy at all times.',
    'A minimum of 75% attendance is required to appear for the annual examinations.',
    'The school reserves the right to cancel an admission if any information or document is found to be false.',
    'One calendar month’s notice in writing is required for withdrawal; a Transfer Certificate is issued only after all dues are cleared.',
    'The management’s decision on admissions is final.'
  ]
};

export const earlyYears = {
  session: '2027–28',
  intro: 'Give your little one a joyful start. Admissions are now open for Nursery and Jr.KG for the academic year 2027–28.',
  classes: [
    { title: 'Nursery', age: '3+ years as on 1 June 2027', icon: 'palette', text: 'Play-based learning that builds language, motor skills and confidence in a warm, safe setting.' },
    { title: 'Jr.KG', age: '4+ years as on 1 June 2027', icon: 'book', text: 'Early literacy and numeracy through stories, songs, activities and hands-on exploration.' }
  ],
  highlights: [
    { icon: 'shield', title: 'Safe & Caring', text: 'CCTV-monitored classrooms, trained ayahs and a nurse on campus.' },
    { icon: 'users', title: 'Small Class Size', text: 'Individual attention from caring, experienced early-years teachers.' },
    { icon: 'palette', title: 'Learning Through Play', text: 'Bright activity rooms, toys, art and outdoor play every day.' },
    { icon: 'bus', title: 'Transport', text: 'Door-to-door bus service with a lady attendant on every bus.' }
  ],
  dates: [
    { label: 'Application forms available', value: 'From 1 November 2026' },
    { label: 'Last date to submit forms', value: '31 January 2027' },
    { label: 'Parent interaction', value: 'February 2027' },
    { label: 'Classes begin', value: 'June 2027' }
  ],
  documents: [
    'Birth certificate of the child (photocopy)',
    'Aadhaar card of the child and parents (photocopy)',
    'Four passport-size photographs of the child',
    'Two passport-size photographs of each parent'
  ]
};
