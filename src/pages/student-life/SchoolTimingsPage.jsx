import { timings } from '../../data/studentLife';
import StudentLifeLayout from '../../components/StudentLifeLayout';
import Icon from '../../components/Icon';

export default function SchoolTimingsPage() {
  return (
    <StudentLifeLayout intro="School hours, remedial classes, the daily schedule and office timings.">
      <div className="row g-4">
        {[...timings.schedule, ...timings.remedial].map((s, i) => (
          <div className="col-sm-6 col-lg-3" key={`${s.label}-${s.days}`}>
            <article className="info-card reveal" style={{ '--d': `${i * 80}ms` }}>
              <span className="feature-icon"><Icon name="clock" size={22} strokeWidth={1.3} /></span>
              <p className="eyebrow mb-1">{s.days}</p>
              <h3>{s.time}</h3>
              <p>{s.label}</p>
            </article>
          </div>
        ))}
      </div>

      <div className="row g-4 g-lg-5 mt-3">
        <div className="col-md-7">
          <h2 className="section-title reveal">A typical school day</h2>
          <table className="data-table reveal">
            <thead><tr><th scope="col">Time</th><th scope="col">Activity</th></tr></thead>
            <tbody>
              {timings.day.map((d) => (
                <tr key={d.time}><td>{d.time}</td><td>{d.item}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="col-md-5">
          <h2 className="section-title reveal">Office hours</h2>
          <article className="info-card is-auto reveal">
            <ul className="dot-list mt-0">{timings.office.map((o) => <li key={o}>{o}</li>)}</ul>
          </article>
          <h3 className="h4 mt-4 reveal">Please note</h3>
          <ul className="dot-list reveal">{timings.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </div>
    </StudentLifeLayout>
  );
}
