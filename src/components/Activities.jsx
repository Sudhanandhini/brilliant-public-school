import { activities } from '../data/siteData';
import SectionHeading from './SectionHeading';
import Img from './Img';
import Icon from './Icon';
import NewsTicker from './NewsTicker';

export default function Activities() {
  return (
    <section id="activities" className="section bg-white" aria-labelledby="activities-title">
      <div className="container-xl">
        <SectionHeading
          id="activities-title"
          eyebrow="Beyond Academics"
          title="Developing the Whole Child"
          intro="Some of the most important lessons happen outside the classroom. Every student takes part in sport, the arts and community life."
        />
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="act-grid">
              {activities.map((a, i) => (
                <article className="act-card reveal" key={a.title} style={{ '--d': `${(i % 2) * 120}ms` }}>
                  <div className="act-media">
                    <div className="act-img">
                      <Img src={a.image.src} alt={a.image.alt} maxW={800} sizes="(min-width: 992px) 30vw, (min-width: 768px) 50vw, 100vw" />
                    </div>
                    <span className="act-icon" aria-hidden="true"><Icon name={a.icon} size={20} /></span>
                  </div>
                  <div className="act-body">
                    <h3>{a.title}</h3>
                    <p>{a.summary}</p>
                    <ul className="tag-list" aria-label={`${a.title} programmes`}>
                      {a.items.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="col-lg-4 news-col reveal">
            <NewsTicker />
          </div>
        </div>
      </div>
    </section>
  );
}
