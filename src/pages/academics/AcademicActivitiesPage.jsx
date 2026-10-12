import { activities } from '../../data/siteData';
import { academicActivities, events } from '../../data/academicsPages';
import AcademicsLayout from '../../components/AcademicsLayout';
import Icon from '../../components/Icon';

export default function AcademicActivitiesPage() {
  return (
    <AcademicsLayout intro="Learning beyond textbooks: exhibitions, competitions, clubs and field trips through the year.">
      <div className="row g-4">
        {academicActivities.map((a, i) => (
          <div className="col-sm-6 col-xl-4" key={a.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 3) * 80}ms` }}>
              <span className="feature-icon"><Icon name={a.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">Co-curricular activities</h2>
      <div className="row g-4">
        {activities.map((a, i) => (
          <div className="col-md-6" key={a.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <h3 className="d-flex align-items-center gap-2"><Icon name={a.icon} size={20} strokeWidth={1.5} />{a.title}</h3>
              <p>{a.summary}</p>
              <ul className="tag-list">{a.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">Annual calendar of events</h2>
      <table className="data-table reveal">
        <thead><tr><th scope="col">Month</th><th scope="col">Events</th></tr></thead>
        <tbody>
          {events.map((e) => <tr key={e.month}><td>{e.month}</td><td>{e.items.join(' · ')}</td></tr>)}
        </tbody>
      </table>
    </AcademicsLayout>
  );
}
