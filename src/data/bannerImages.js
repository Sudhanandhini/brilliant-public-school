/* ==================================================================
   BANNER PHOTOS — every image placed in src/images is picked up
   automatically (sorted by file name) and used for the home-page hero
   slider and the banners at the top of inner pages. To change the
   banners, add, remove or rename files in src/images.

   Banners show students only: photos of empty rooms (classroom, labs)
   are listed in NOT_BANNER and kept out of the slider and page banners.
   They are still used elsewhere (facility cards, infrastructure pages).
   ================================================================== */

const NOT_BANNER = [
  '719858122-0b83dd9c-a2eb-47be-92cc-e1aec47e5686.jpeg', // empty classroom
  '736925199-046f35ad-0661-4fd6-b368-50b5f26cfec3.jpeg', // science lab
  '736926701-edfd653d-24d8-4ff8-96a3-fcfd4dceabc3.jpeg', // computer lab
  'sub-banner.jpeg' // inner-page banner only (see pageBanners.js)
];

const files = import.meta.glob('../images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default'
});

export const bannerPhotos = Object.keys(files)
  .filter((key) => !NOT_BANNER.includes(key.split('/').pop()))
  .sort()
  .map((key) => files[key]);

/** The n-th banner photo, cycling through the list; '' if none exist yet. */
export const bannerPhoto = (n) =>
  bannerPhotos.length ? bannerPhotos[n % bannerPhotos.length] : '';
