import { uniform } from '../../data/studentLife';
import StudentLifeLayout from '../../components/StudentLifeLayout';
import Icon from '../../components/Icon';

export default function SchoolUniformPage() {
  return (
    <StudentLifeLayout intro="A neat uniform builds a sense of belonging, equality and pride in our school.">
      {uniform.sets.map((set) => (
        <section key={set.title} className="mb-5">
          <p className="eyebrow reveal">{set.days}</p>
          <h2 className="section-title reveal">{set.title}</h2>
          <div className="row g-4">
            {[['Boys', set.boys], ['Girls', set.girls]].map(([who, items], i) => (
              <div className="col-md-6" key={who}>
                <article className="info-card reveal" style={{ '--d': `${i * 80}ms` }}>
                  <h3>{who}</h3>
                  <ul className="dot-list">{items.map((it) => <li key={it}>{it}</li>)}</ul>
                </article>
              </div>
            ))}
          </div>
        </section>
      ))}

      <blockquote className="statement-card reveal">
        <h2 className="h4 d-flex align-items-center gap-2"><Icon name="shield" size={22} />Winter wear</h2>
        <p className="mb-0">{uniform.winter}</p>
      </blockquote>

      <h2 className="section-title mt-5 reveal">Uniform guidelines</h2>
      <ol className="num-list">
        {uniform.notes.map((n, i) => (
          <li key={n} className="reveal" style={{ '--d': `${i * 60}ms` }}>
            <span className="num-badge">{String(i + 1).padStart(2, '0')}</span>
            <p>{n}</p>
          </li>
        ))}
      </ol>
    </StudentLifeLayout>
  );
}
