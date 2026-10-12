import { discipline } from '../../data/studentLife';
import StudentLifeLayout from '../../components/StudentLifeLayout';
import Icon from '../../components/Icon';

export default function DisciplinePolicyPage() {
  return (
    <StudentLifeLayout intro="Guiding children towards self-discipline, respect and responsibility.">
      <p className="lead-serif reveal">{discipline.intro}</p>

      <div className="row g-4 mt-1">
        {discipline.principles.map((p, i) => (
          <div className="col-sm-6" key={p.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={p.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">How we respond to misconduct</h2>
      <ol className="timeline">
        {discipline.steps.map((s, i) => (
          <li key={s.title} className="reveal" style={{ '--d': `${i * 80}ms` }}>
            <span className="timeline-year">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <blockquote className="statement-card reveal">
        <p className="mb-0 d-flex gap-2"><Icon name="shield" size={22} />{discipline.note}</p>
      </blockquote>
    </StudentLifeLayout>
  );
}
