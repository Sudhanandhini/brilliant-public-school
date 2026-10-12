/* ==================================================================
   PAGE BANNERS — background photo for the banner at the top of each
   inner-page section, keyed by the section's base path. Replace with
   the school's own photos (e.g. '/images/banners/about.jpg' in /public).
   A page can override its section's photo via InnerLayout's `bannerImage`.
   ================================================================== */

import aboutImg from '../banner.jpg';
import admissionImg from '../banner2.jpg';

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const pageBanners = {
  '/about': { src: aboutImg, alt: '' },
  '/student-life': { src: U('1529156069898-49953e39b3ac'), alt: '' },
  '/admission': { src: admissionImg, alt: '' },
  '/academics': { src: U('1509062522246-3755977927d7'), alt: '' },
  '/gallery': { src: U('1492684223066-81342ee5ff30'), alt: '' },
  '/syllabus': { src: U('1497633762265-9d179a990aa6'), alt: '' },
  '/infrastructure': { src: U('1562774053-701939374585'), alt: '' },
  '/help-desk': { src: U('1541339907198-e08756dedf3f'), alt: '' }
};
