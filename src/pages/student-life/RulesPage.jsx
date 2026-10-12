import { rules } from '../../data/studentLife';
import StudentLifeLayout from '../../components/StudentLifeLayout';
import Icon from '../../components/Icon';

export default function RulesPage() {
  return (
    <StudentLifeLayout intro="Rules that keep our school safe, orderly and a good place to learn.">
      <div className="row g-4">
        {rules.map((r, i) => (
          <div className="col-md-6" key={r.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={r.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{r.title}</h3>
              <ul className="dot-list">{r.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </article>
          </div>
        ))}
      </div>
    </StudentLifeLayout>
  );
}
