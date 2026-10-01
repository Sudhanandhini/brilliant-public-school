import { useCallback, useMemo, useState } from 'react';
import { school, gallery, galleryCategories } from '../data/siteData';
import SectionHeading from './SectionHeading';
import Img from './Img';
import Icon from './Icon';
import Lightbox from './Lightbox';

const counts = gallery.reduce((acc, g) => ({ ...acc, [g.cat]: (acc[g.cat] || 0) + 1 }), {});

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(-1);

  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((g) => g.cat === filter)), [filter]);
  const close = useCallback(() => setOpen(-1), []);
  const nav = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length]);

  return (
    <section id="gallery" className="section bg-cream" aria-labelledby="gallery-title">
      <div className="container-xl">
        <SectionHeading
          id="gallery-title"
          center
          eyebrow="Student Life"
          title="Moments From Our Campus"
          intro="A glimpse into everyday life at school: classrooms, playing fields, stages and celebrations."
        />

        <div className="gallery-filters reveal" role="group" aria-label="Filter gallery">
          {['All', ...galleryCategories].map((c) => (
            <button key={c} type="button" className={`filter-btn${filter === c ? ' active' : ''}`}
              aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c}<sup>{c === 'All' ? gallery.length : counts[c] || 0}</sup>
            </button>
          ))}
        </div>

        <div className={`gallery-grid${filter === 'All' ? ' is-bento' : ''}`} key={filter}>
          {items.map((g, i) => (
            <button key={g.src} type="button" className={`g-item g-${g.shape}`} onClick={() => setOpen(i)}
              aria-label={`Open image: ${g.alt}`} style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
              <Img src={g.src} alt={g.alt} maxW={1200}
                sizes={g.shape === 'big' || g.shape === 'wide' ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'} />
              <span className="g-cap" aria-hidden="true">
                <span className="g-zoom"><Icon name="zoom" size={18} /></span>
                <span className="g-cat">{g.cat}</span>
                <span className="g-title">{g.alt}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="gallery-more reveal">
          <a href={school.social.instagram} className="btn-x btn-outline-navy">
            <Icon name="instagram" size={16} /> Follow Our Campus Life
          </a>
        </div>
      </div>

      {open > -1 && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}
    </section>
  );
}
