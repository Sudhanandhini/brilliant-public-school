import { stats, achievements } from '../../data/siteData';
import AboutLayout from '../../components/AboutLayout';
import Counter from '../../components/Counter';
import Icon from '../../components/Icon';

export default function AchievementsPage() {
  return (
    <AboutLayout intro="Results that reflect the dedication of our students, the guidance of our teachers and the support of our families.">
      <div className="bg-navy-deep inner-stats reveal">
        <dl className="stats mb-0">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="stat-label">{s.label}</dt>
              <dd className="stat-num"><Counter end={s.end} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="row g-4 mt-2">
        {achievements.map((a, i) => (
          <div className="col-md-6" key={a.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={a.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{a.title}</h3>
              <ul className="year-list">
                {a.items.map((it) => (
                  <li key={it.text}><span className="yr">{it.year}</span><span>{it.text}</span></li>
                ))}
              </ul>
            </article>
          </div>
        ))}
      </div>
    </AboutLayout>
  );
}
