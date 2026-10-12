/* ==================================================================
   HELP DESK sub-pages — one entry per item in the "Help Desk" menu.
   Contact numbers per department, landmarks and terms are
   placeholders: replace them with the school's actual details.
   ================================================================== */

export const helpDeskPages = [
  { path: '/help-desk/feedback', label: 'Feedback', title: 'Feedback' },
  { path: '/help-desk/contact-us', label: 'Contact Us', title: 'Contact Us' },
  { path: '/help-desk/terms-and-conditions', label: 'Terms and Conditions', title: 'Terms and Conditions' },
  { path: '/help-desk/location-map', label: 'Google Location Map', title: 'Location Map' }
];

export const feedbackTopics = ['Academics', 'Teachers', 'Transport', 'Facilities', 'Events & Activities', 'Website', 'Other'];
export const feedbackRoles = ['Parent', 'Student', 'Alumni', 'Visitor'];

export const departments = [
  { icon: 'cap', name: 'Admissions Office', text: 'New admissions, campus visits and enquiries.' },
  { icon: 'book', name: 'Principal’s Office', text: 'Academic matters and appointments with the principal.' },
  { icon: 'clock', name: 'Accounts Office', text: 'Fee payments, receipts and concessions.' },
  { icon: 'bus', name: 'Transport Desk', text: 'Bus routes, pick-up points and transport fees.' }
];

export const directions = {
  landmarks: [
    'Near Ring Road, Hemavathi Nagar (Last Stage)',
    'About 3 km from Hassan KSRTC Bus Stand',
    'About 4 km from Hassan Railway Station'
  ],
  // Opens Google Maps with directions to the school
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Brilliant+Public+School+Hemavathi+Nagar+Hassan'
};

export const terms = [
  {
    title: 'Use of this website',
    items: [
      'The content on this website is for general information about the school and may change without notice.',
      'Photographs, logos and text on this website belong to the school and may not be copied without permission.',
      'Links to other websites are provided for convenience; the school is not responsible for their content.'
    ]
  },
  {
    title: 'Information you share',
    items: [
      'Details submitted through enquiry and feedback forms are used only to respond to you and are not shared with third parties.',
      'Please make sure the information you submit is accurate and complete.',
      'Photographs of students are published only with parental consent; contact the office to request removal.'
    ]
  },
  {
    title: 'Admissions & fees',
    items: [
      'Admission is subject to seat availability, document verification and the school’s admission policy.',
      'Fees once paid are non-refundable except the caution deposit, as per school policy.',
      'Detailed admission terms are listed on the Admission Procedure page.'
    ]
  },
  {
    title: 'Conduct & safety',
    items: [
      'Students, parents and visitors must follow the school rules and the instructions of school staff.',
      'Visitors must sign in at the security desk; CCTV surveillance is in operation across the campus.',
      'The school may update these terms at any time; the latest version will always be published here.'
    ]
  }
];
