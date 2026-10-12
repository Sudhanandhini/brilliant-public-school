import { prayer } from '../../data/studentLife';
import StudentLifeLayout from '../../components/StudentLifeLayout';

export default function SchoolPrayerPage() {
  return (
    <StudentLifeLayout intro="Every school day begins together, with prayer and the morning assembly.">
      <figure className="prayer-card reveal">
        <span className="quote-mark" aria-hidden="true">“</span>
        <h2 className="section-title">{prayer.title}</h2>
        <blockquote>
          {prayer.lines.map((l) => <p key={l}>{l}</p>)}
        </blockquote>
      </figure>

      <h2 className="section-title mt-5 reveal">Morning assembly</h2>
      <ol className="timeline">
        {prayer.assembly.map((a, i) => (
          <li key={a.title} className="reveal" style={{ '--d': `${i * 80}ms` }}>
            <span className="timeline-year">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </StudentLifeLayout>
  );
}
