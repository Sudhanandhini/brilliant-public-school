/* ==================================================================
   BANNER PHOTOS — every image placed in src/images is picked up
   automatically (sorted by file name) and used for the home-page hero
   slider and the banners at the top of inner pages. To change the
   banners, add, remove or rename files in src/images.
   ================================================================== */

const files = import.meta.glob('../images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default'
});

export const bannerPhotos = Object.keys(files)
  .sort()
  .map((key) => files[key]);

/** The n-th banner photo, cycling through the list; '' if none exist yet. */
export const bannerPhoto = (n) =>
  bannerPhotos.length ? bannerPhotos[n % bannerPhotos.length] : '';
