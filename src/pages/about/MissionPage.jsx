import { mission } from '../../data/aboutPages';
import AboutLayout from '../../components/AboutLayout';
import Icon from '../../components/Icon';

export default function MissionPage() {
  return (
    <AboutLayout intro="How we turn our vision into everyday practice.">
      <blockquote className="statement-card reveal">
        <Icon name="target" size={34} strokeWidth={1.3} />
        <p className="statement">{mission.statement}</p>
        <p className="text-muted-x mb-0">{mission.text}</p>
      </blockquote>

      <h2 className="section-title mt-5 reveal">Our commitments</h2>
      <ol className="num-list">
        {mission.goals.map((g, i) => (
          <li key={g} className="reveal" style={{ '--d': `${i * 60}ms` }}>
            <span className="num-badge">{String(i + 1).padStart(2, '0')}</span>
            <p>{g}</p>
          </li>
        ))}
      </ol>
    </AboutLayout>
  );
}
