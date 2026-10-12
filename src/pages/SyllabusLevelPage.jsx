import { Link, useLocation } from 'react-router-dom';
import { syllabusPages, syllabusLevels } from '../data/syllabusPages';
import InnerLayout from '../components/InnerLayout';
import Icon from '../components/Icon';

// '/syllabus' redirects to the first level (see App.jsx)
const section = { label: 'Syllabus', path: '/syllabus', pages: syllabusPages };

/** Syllabus for one school level (Nursery / Primary / Middle / Secondary), chosen by the route. */
export default function SyllabusLevelPage() {
  const { pathname } = useLocation();
  const level = syllabusLevels[pathname];
  if (!level) return null;

  return (
    <InnerLayout section={section} eyebrow={level.classes} intro={level.intro}>
      <div className="row g-4 g-lg-5 mb-5">
        <div className="col-md-7">
          <p className="eyebrow reveal">Karnataka State Syllabus</p>
          <h2 className="section-title reveal">Our approach</h2>
          <ul className="dot-list reveal">{level.approach.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
        <div className="col-md-5">
          <article className="info-card reveal">
            <span className="feature-icon"><Icon name="clock" size={22} strokeWidth={1.3} /></span>
            <h3>Assessment</h3>
            <p>{level.assessment}</p>
          </article>
        </div>
      </div>

      <h2 className="section-title reveal">Subjects &amp; key topics</h2>
      <div className="row g-4">
        {level.subjects.map((s, i) => (
          <div className="col-md-6 col-xl-4" key={s.name}>
            <article className="info-card reveal" style={{ '--d': `${(i % 3) * 80}ms` }}>
              <span className="feature-icon"><Icon name={s.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{s.name}</h3>
              <ul className="dot-list">{s.topics.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          </div>
        ))}
      </div>

      <aside className="help-box reveal">
        <div>
          <h2 className="h4 mb-1">Need the detailed syllabus?</h2>
          <p className="mb-0">The complete chapter-wise syllabus is available from the school office and class teachers.</p>
        </div>
        {level.pdf
          ? <a href={level.pdf} className="btn-x btn-gold" download>Download PDF <Icon name="arrowRight" size={16} /></a>
          : <Link to="/about/state-syllabus" className="btn-x btn-gold">About State Syllabus <Icon name="arrowRight" size={16} /></Link>}
      </aside>
    </InnerLayout>
  );
}
