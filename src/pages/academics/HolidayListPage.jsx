import { holidays } from '../../data/academicsPages';
import AcademicsLayout from '../../components/AcademicsLayout';
import Icon from '../../components/Icon';

const fmt = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', opts);
const weekday = (iso) => fmt(iso, { weekday: 'long' });

export default function HolidayListPage() {
  return (
    <AcademicsLayout eyebrow={`Academic Year ${holidays.session}`} intro="Public holidays and vacations for the current academic year.">
      <h2 className="section-title reveal">Holidays {holidays.session}</h2>
      <table className="data-table reveal">
        <thead><tr><th scope="col">Date</th><th scope="col">Day</th><th scope="col">Occasion</th></tr></thead>
        <tbody>
          {holidays.list.map((h) => (
            <tr key={h.date}>
              <td><time dateTime={h.date}>{fmt(h.date)}</time></td>
              <td>{weekday(h.date)}</td>
              <td>{h.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="section-title mt-5 reveal">Vacations</h2>
      <div className="row g-4">
        {holidays.vacations.map((v, i) => (
          <div className="col-md-4" key={v.name}>
            <article className="info-card reveal" style={{ '--d': `${i * 80}ms` }}>
              <span className="feature-icon"><Icon name="clock" size={22} strokeWidth={1.3} /></span>
              <h3>{v.name}</h3>
              <p>
                <time dateTime={v.from}>{fmt(v.from)}</time> – <time dateTime={v.to}>{fmt(v.to)}</time>
              </p>
            </article>
          </div>
        ))}
      </div>

      <h2 className="h4 mt-5 reveal">Please note</h2>
      <ul className="dot-list reveal">{holidays.notes.map((n) => <li key={n}>{n}</li>)}</ul>
    </AcademicsLayout>
  );
}
