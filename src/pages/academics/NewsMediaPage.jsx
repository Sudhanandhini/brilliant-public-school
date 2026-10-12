import { useState } from 'react';
import { Link } from 'react-router-dom';
import { news } from '../../data/siteData';
import { media } from '../../data/academicsPages';
import AcademicsLayout from '../../components/AcademicsLayout';
import Icon from '../../components/Icon';

const fmt = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const mediaIcon = { Press: 'book', Video: 'play', Photo: 'zoom' };

export default function NewsMediaPage() {
  const categories = ['All', ...new Set(news.map((n) => n.category))];
  const [cat, setCat] = useState('All');
  const shown = cat === 'All' ? news : news.filter((n) => n.category === cat);

  return (
    <AcademicsLayout intro="Latest announcements, achievements and media coverage from our school.">
      <h2 className="section-title reveal">Latest news</h2>
      <div className="filter-chips reveal" role="group" aria-label="Filter news by category">
        {categories.map((c) => (
          <button key={c} type="button" className={c === cat ? 'active' : undefined} aria-pressed={c === cat} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <ul className="news-list">
        {shown.map((n) => (
          <li key={n.title}>
            <time className="nl-date" dateTime={n.date}>
              <span>{new Date(`${n.date}T00:00:00`).getDate()}</span>
              {new Date(`${n.date}T00:00:00`).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </time>
            <div>
              <span className="nl-cat">{n.category}</span>
              <h3>
                {n.link && n.link !== '#'
                  ? <Link to={n.link.startsWith('#') ? `/${n.link}` : n.link}>{n.title}</Link>
                  : n.title}
              </h3>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="section-title mt-5 reveal">In the media</h2>
      <div className="row g-4">
        {media.map((m, i) => (
          <div className="col-md-6" key={m.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={mediaIcon[m.type] || 'book'} size={22} strokeWidth={1.3} /></span>
              <p className="eyebrow mb-1">{m.type} · {fmt(m.date)}</p>
              <h3>{m.title}</h3>
              <p>{m.source}</p>
            </article>
          </div>
        ))}
      </div>
    </AcademicsLayout>
  );
}
