/* ==================================================================
   GALLERY sub-pages — one entry per item in the "Gallery" menu.
   Each level has its own photo album. Replace the photos below with
   the school's own (e.g. '/images/gallery/nursery-1.jpg' in /public).
   `cat` is the event/category shown as a filter on the page.
   ================================================================== */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const galleryPages = [
  { path: '/gallery/nursery', label: 'Nursery', title: 'Nursery Gallery', intro: 'Little learners exploring colours, stories, songs and play.' },
  { path: '/gallery/primary', label: 'Primary', title: 'Primary Gallery', intro: 'Classes 1 – 5: building foundations with curiosity and fun.' },
  { path: '/gallery/middle', label: 'Middle', title: 'Middle School Gallery', intro: 'Classes 6 – 8: projects, labs, clubs and growing confidence.' },
  { path: '/gallery/secondary', label: 'Secondary', title: 'Secondary Gallery', intro: 'Classes 9 – 10: focus, leadership and memorable final years.' }
];

export const albums = {
  '/gallery/nursery': [
    { src: U('1587654780291-39c9404d746b'), alt: 'Children building with colourful blocks', cat: 'Classroom' },
    { src: U('1513364776144-60967b0f800f'), alt: 'Children enjoying a craft activity', cat: 'Activities' },
    { src: U('1503454537195-1dcabb73ffb9'), alt: 'Little ones at an art session', cat: 'Activities' },
    { src: U('1503454537195-1dcabb73ffb9'), alt: 'Young children playing together', cat: 'Play Time' },
    { src: U('1587654780291-39c9404d746b'), alt: 'Colourful toys and learning materials', cat: 'Classroom' },
    { src: U('1533227268428-f9ed0900fb3b'), alt: 'Festival celebration', cat: 'Celebrations' }
  ],
  '/gallery/primary': [
    { src: U('1503676260728-1c00da094a0b'), alt: 'Primary students smiling in class', cat: 'Classroom' },
    { src: U('1509062522246-3755977927d7'), alt: 'Students working together in class', cat: 'Classroom' },
    { src: U('1497633762265-9d179a990aa6'), alt: 'Reading time in the library', cat: 'Library' },
    { src: U('1513364776144-60967b0f800f'), alt: 'Painting and art supplies', cat: 'Activities' },
    { src: U('1574629810360-7efbbe195018'), alt: 'Students playing football', cat: 'Sports' },
    { src: U('1492684223066-81342ee5ff30'), alt: 'Annual day celebrations', cat: 'Events' }
  ],
  '/gallery/middle': [
    { src: U('1532094349884-543bc11b234d'), alt: 'Experiment in the science lab', cat: 'Labs' },
    { src: U('1517694712202-14dd9538aa97'), alt: 'Students in the computer lab', cat: 'Labs' },
    { src: U('1509062522246-3755977927d7'), alt: 'Classroom lesson in progress', cat: 'Classroom' },
    { src: U('1546519638-68e109498ffc'), alt: 'Basketball practice', cat: 'Sports' },
    { src: U('1511671782779-c97d3d27a1d4'), alt: 'Music performance', cat: 'Events' },
    { src: U('1503095396549-807759245b35'), alt: 'Theatre performance on stage', cat: 'Events' }
  ],
  '/gallery/secondary': [
    { src: U('1427504494785-3a9ca7044f45'), alt: 'Secondary students studying together', cat: 'Classroom' },
    { src: U('1571260899304-425eee4c7efc'), alt: 'Group study session', cat: 'Classroom' },
    { src: U('1524178232363-1fb2b075b655'), alt: 'Seminar in the school hall', cat: 'Events' },
    { src: U('1531415074968-036ba1b575da'), alt: 'Cricket on the school ground', cat: 'Sports' },
    { src: U('1461896836934-ffe607ba8211'), alt: 'Athletics on the running track', cat: 'Sports' },
    { src: U('1523580494863-6f3031224c94'), alt: 'Farewell celebration', cat: 'Celebrations' }
  ]
};
