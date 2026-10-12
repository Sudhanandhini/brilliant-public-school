import { useCallback, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { galleryPages, albums } from '../data/galleryPages';
import InnerLayout from '../components/InnerLayout';
import Img from '../components/Img';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';

// '/gallery' redirects to the first album (see App.jsx)
const section = { label: 'Gallery', path: '/gallery', pages: galleryPages };

/** One photo album per school level (Nursery / Primary / Middle / Secondary), chosen by the route. */
export default function GalleryLevelPage() {
  const { pathname } = useLocation();
  const page = galleryPages.find((p) => p.path === pathname);
  const album = albums[pathname] || [];

  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(-1);
  const cats = ['All', ...new Set(album.map((g) => g.cat))];
  const items = useMemo(() => (filter === 'All' ? album : album.filter((g) => g.cat === filter)), [album, filter]);
  const close = useCallback(() => setOpen(-1), []);
  const nav = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length]);

  return (
    <InnerLayout section={section} eyebrow="Photo Gallery" intro={page?.intro}>
      <div className="filter-chips reveal" role="group" aria-label="Filter photos">
        {cats.map((c) => (
          <button key={c} type="button" className={c === filter ? 'active' : undefined}
            aria-pressed={c === filter} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="gallery-grid level-grid" key={filter}>
        {items.map((g, i) => (
          <button key={g.src} type="button" className="g-item" onClick={() => setOpen(i)}
            aria-label={`Open image: ${g.alt}`} style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
            <Img src={g.src} alt={g.alt} maxW={1200} sizes="(min-width: 1200px) 25vw, (min-width: 576px) 45vw, 100vw" />
            <span className="g-cap" aria-hidden="true">
              <span className="g-zoom"><Icon name="zoom" size={18} /></span>
              <span className="g-cat">{g.cat}</span>
              <span className="g-title">{g.alt}</span>
            </span>
          </button>
        ))}
      </div>

      {open > -1 && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}
    </InnerLayout>
  );
}
