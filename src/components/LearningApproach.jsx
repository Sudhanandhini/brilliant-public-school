import { steps } from '../data/siteData';
import SectionHeading from './SectionHeading';

export default function LearningApproach() {
  return (
    <section className="section bg-white" aria-labelledby="approach-title">
      <div className="container-xl">
        <SectionHeading
          id="approach-title"
          center
          eyebrow="Our Learning Approach"
          title="Five Stages of Meaningful Learning"
          intro="Every lesson, project and experience at our school follows a simple philosophy that turns curiosity into leadership."
        />
        <div className="journey">
          <span className="journey-line reveal-line" aria-hidden="true" />
          <ol className="journey-steps">
            {steps.map((s, i) => (
              <li className="step reveal" key={s.n} style={{ '--d': `${i * 150}ms` }}>
                <span className="step-num" aria-hidden="true">{s.n}</span>
                <div>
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
