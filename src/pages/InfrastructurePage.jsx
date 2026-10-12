import { Link, useLocation } from 'react-router-dom';
import { infrastructurePages, infrastructure } from '../data/infrastructurePages';
import InnerLayout from '../components/InnerLayout';
import Img from '../components/Img';
import Icon from '../components/Icon';

// '/infrastructure' redirects to the first page (see App.jsx)
const section = { label: 'Infrastructure', path: '/infrastructure', pages: infrastructurePages };

/** One infrastructure facility (Library, Science Lab…), chosen by the route. */
export default function InfrastructurePage() {
  const { pathname } = useLocation();
  const f = infrastructure[pathname];
  if (!f) return null;

  return (
    <InnerLayout section={section} intro={f.intro} bannerImage={f.image}>
      <div className="row align-items-center g-4 g-lg-5 mb-5">
        <div className="col-md-6">
          <div className="inner-figure img-wrap reveal">
            <Img src={f.image.src} alt={f.image.alt} maxW={1200} sizes="(min-width: 992px) 35vw, 100vw" />
          </div>
        </div>
        <div className="col-md-6">
          <span className="feature-icon reveal"><Icon name={f.icon} size={24} strokeWidth={1.3} /></span>
          <p className="lead-serif reveal">{f.text}</p>
        </div>
      </div>

      <dl className="mini-stats reveal">
        {f.stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="section-title mt-5 reveal">Highlights</h2>
      <div className="row g-4">
        {f.features.map((h, i) => (
          <div className="col-sm-6" key={h.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={h.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </article>
          </div>
        ))}
      </div>

      {f.link && (
        <p className="mt-4 reveal">
          <Link to={f.link.to} className="btn-x btn-navy">{f.link.label} <Icon name="arrowRight" size={16} /></Link>
        </p>
      )}
    </InnerLayout>
  );
}
