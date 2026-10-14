import { features } from '../data/siteData';
import SectionHeading from './SectionHeading';
import Icon from './Icon';

export default function WhyChooseUs() {
  return (
    <section className="section bg-navy" aria-labelledby="why-title">
      <div className="container-xl">
        <SectionHeading
          id="why-title"
          center
          light
          eyebrow="Why Choose Us"
          title="A School Families Trust for Generations"
          intro="Six commitments that guide everything we do for our students."
        />
        <div className="feature-grid">
          {features.map((f, i) => (
            <article className="feature reveal" key={f.title} style={{ '--d': `${(i % 3) * 100}ms`, '--i': i }}>
              <span className="feature-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="feature-icon"><Icon name={f.icon} size={24} strokeWidth={1.3} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
