import { academics } from '../data/siteData';
import SectionHeading from './SectionHeading';
import Img from './Img';

export default function Academics() {
  return (
    <section id="academics" className="section bg-white" aria-labelledby="academics-title">
      <div className="container-xl">
        <SectionHeading
          id="academics-title"
          center
          eyebrow="Academic Excellence"
          title="Education Designed for Every Stage of Growth"
          intro="A carefully sequenced curriculum that grows with your child, from first words on a page to board examination success."
        />
        <div className="row g-4">
          {academics.map((s, i) => (
            <div className="col-md-6 col-lg-4" key={s.title}>
              <article className="stage-card reveal" style={{ '--d': `${i * 120}ms` }}>
                <div className="stage-media">
                  <Img src={s.image.src} alt={s.image.alt} maxW={800} sizes="(min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw" />
                  <span className="stage-classes">{s.classes}</span>
                </div>
                <div className="stage-body">
                  <span className="stage-roman" aria-hidden="true">{s.roman}</span>
                  <h3>{s.title}</h3>
                  <p>{s.intro}</p>
                  <ul className="check-list">
                    {s.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
