/* ==================================================================
   PAGE BANNERS — background photo for the banner at the top of each
   inner-page section, keyed by the section's base path. Photos come
   from src/images (see bannerImages.js).
   ================================================================== */

import { bannerPhoto } from './bannerImages';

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
  sections.map((path, i) => [path, { src: bannerPhoto(i), alt: '' }])
);
