import { vision } from '../../data/aboutPages';
import AboutLayout from '../../components/AboutLayout';
import Icon from '../../components/Icon';

export default function VisionPage() {
  return (
    <AboutLayout intro="The future we want for every child who walks through our gates.">
      <blockquote className="statement-card reveal">
        <Icon name="compass" size={34} strokeWidth={1.3} />
        <p className="statement">{vision.statement}</p>
        <p className="text-muted-x mb-0">{vision.text}</p>
      </blockquote>

      <h2 className="section-title mt-5 reveal">What our vision stands for</h2>
      <div className="row g-4">
        {vision.pillars.map((p, i) => (
          <div className="col-sm-6" key={p.title}>
            <article className="info-card reveal" style={{ '--d': `${i * 80}ms` }}>
              <span className="feature-icon"><Icon name={p.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          </div>
        ))}
      </div>
    </AboutLayout>
  );
}
