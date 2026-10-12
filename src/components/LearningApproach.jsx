import { steps } from '../data/siteData';
import SectionHeading from './SectionHeading';
import Icon from './Icon';

export default function LearningApproach() {
  return (
    <section className="section bg-white approach" aria-labelledby="approach-title">
      <div className="container-xl">
        <SectionHeading
          id="approach-title"
          center
          eyebrow="Our Learning Approach"
          title="Five Stages of Meaningful Learning"
          intro="Every lesson, project and experience at our school follows a simple philosophy that turns curiosity into leadership."
        />
        <div className="journey">
          <span className="journey-line reveal-line" aria-hidden="true">
            <span className="journey-dot" />
          </span>
          <ol className="journey-steps">
            {steps.map((s, i) => (
              <li className="step reveal" key={s.n} style={{ '--d': `${i * 350}ms` }}>
                <span className="step-node" aria-hidden="true">
                  <span className="step-ring" />
                  <Icon name={s.icon} size={30} />
                  <span className="step-num">{s.n}</span>
                </span>
                <div className="step-card">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
