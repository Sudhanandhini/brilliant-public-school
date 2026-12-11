/* ==================================================================
   PAGE BANNERS — background photo for the banner at the top of each
   inner-page section, keyed by the section's base path. Every inner
   page uses src/images/sub-banner.jpeg; a page can still pass its own
   bannerImage to InnerLayout to override it.
   ================================================================== */

import subBanner from '../images/sub-banner.jpeg';

const sections = [
  '/about',
  '/student-life',
  '/admission',
  '/academics',
  '/gallery',
  '/syllabus',
  '/infrastructure',
  '/help-desk'
];

export const pageBanners = Object.fromEntries(
  sections.map((path) => [path, { src: subBanner, alt: '' }])
);
