import { school } from '../../data/siteData';
import { transport } from '../../data/studentLife';
import StudentLifeLayout from '../../components/StudentLifeLayout';
import Icon from '../../components/Icon';

export default function TransportPage() {
  return (
    <StudentLifeLayout intro="Safe, reliable school buses covering major areas of Hassan.">
      <div className="row g-4">
        {transport.features.map((f, i) => (
          <div className="col-sm-6" key={f.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={f.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">Bus routes</h2>
      <table className="data-table reveal">
        <thead><tr><th scope="col">Route</th><th scope="col">Areas covered</th></tr></thead>
        <tbody>
          {transport.routes.map((r) => <tr key={r.route}><td>{r.route}</td><td>{r.areas}</td></tr>)}
        </tbody>
      </table>
      <p className="mt-3 reveal">
        For route details and fees, contact the transport desk on <a href={school.phoneHref}>{school.phone}</a>.
      </p>

      <h2 className="section-title mt-5 reveal">Transport rules</h2>
      <ol className="num-list">
        {transport.rules.map((n, i) => (
          <li key={n} className="reveal" style={{ '--d': `${i * 60}ms` }}>
            <span className="num-badge">{String(i + 1).padStart(2, '0')}</span>
            <p>{n}</p>
          </li>
        ))}
      </ol>
    </StudentLifeLayout>
  );
}
