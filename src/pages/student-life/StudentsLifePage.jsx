import { Link } from 'react-router-dom';
import { activities } from '../../data/siteData';
import { dayHighlights, studentLifePages } from '../../data/studentLife';
import StudentLifeLayout from '../../components/StudentLifeLayout';
import Img from '../../components/Img';
import Icon from '../../components/Icon';

export default function StudentsLifePage() {
  return (
    <StudentLifeLayout intro="Learning continues well beyond the classroom: in assemblies, on the sports field, on stage and in clubs.">
      <p className="lead-serif reveal">
        A balanced school day gives every child the chance to learn, play, create and lead.
      </p>

      <div className="row g-4 mt-1">
        {dayHighlights.map((h, i) => (
          <div className="col-sm-6" key={h.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={h.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">Activities &amp; clubs</h2>
      <div className="row g-4">
        {activities.map((a, i) => (
          <div className="col-md-6" key={a.title}>
            <article className="info-card has-media reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <div className="img-wrap info-media">
                <Img src={a.image.src} alt={a.image.alt} maxW={800} sizes="(min-width: 992px) 35vw, 90vw" />
              </div>
              <div className="info-body">
                <h3><Icon name={a.icon} size={20} strokeWidth={1.5} />{a.title}</h3>
                <p>{a.summary}</p>
                <ul className="tag-list">{a.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">Good to know</h2>
      <div className="row g-3">
        {studentLifePages.slice(1).map((p) => (
          <div key={p.path} className="col-sm-6 reveal">
            <Link to={p.path} className="explore-link">
              {p.label}
              <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        ))}
      </div>
    </StudentLifeLayout>
  );
}
