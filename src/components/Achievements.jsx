import { stats, achievements } from '../data/siteData';
import SectionHeading from './SectionHeading';
import Counter from './Counter';
import Icon from './Icon';

export default function Achievements() {
  return (
    <section id="achievements" className="section bg-navy-deep" aria-labelledby="achievements-title">
      <div className="container-xl">
        <SectionHeading
          id="achievements-title"
          center
          light
          eyebrow="Achievements"
          title="A Proud Record of Excellence"
          intro="Results that reflect the dedication of our students, the guidance of our teachers and the support of our families."
        />

        <dl className="stats reveal">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="stat-label">{s.label}</dt>
              <dd className="stat-num"><Counter end={s.end} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>

        <div className="row g-4">
          {achievements.map((a, i) => (
            <div className="col-sm-6 col-lg-3" key={a.title}>
              <article className="achieve-card reveal" style={{ '--d': `${i * 100}ms` }}>
                <span className="feature-icon"><Icon name={a.icon} size={22} strokeWidth={1.3} /></span>
                <h3>{a.title}</h3>
                <ul className="achieve-list">
                  {a.items.map((it) => (
                    <li key={it.text}><span className="yr">{it.year}</span><span>{it.text}</span></li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
