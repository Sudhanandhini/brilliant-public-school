import { school, images, principal } from '../data/siteData';
import useAutoSlide from '../hooks/useAutoSlide';
import Img from './Img';
import Icon from './Icon';
import SlideBars from './SlideBars';

const pillars = ['Academic excellence', 'Discipline', 'Creativity', 'Confidence'];
const DELAY = 5000;

export default function About() {
  const years = new Date().getFullYear() - school.established;
  const slides = images.aboutSlides;
  const { index, setIndex } = useAutoSlide(slides.length, DELAY);

  return (
    <section id="about" className="section bg-cream" aria-labelledby="about-title">
      <div className="container-xl">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6">
            <div className="about-media reveal">
              <div className="about-slider" aria-roledescription="carousel" aria-label="Campus photos">
                {slides.map((s, k) => (
                  <div key={s.src} className={`about-slide${k === index ? ' active' : ''}`} aria-hidden={k !== index}>
                    <Img src={s.src} alt={s.alt} sizes="(min-width: 992px) 50vw, 100vw" />
                  </div>
                ))}
                <div className="about-bars">
                  <SlideBars count={slides.length} index={index} onSelect={setIndex} ms={DELAY} label="photo" />
                </div>
                <p className="about-caption">{slides[index].alt}</p>
              </div>
              <div className="about-badge">
                <span className="about-badge-num">{years}+</span>
                <span className="about-badge-label">Years of nurturing<br />young minds</span>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="about-copy ps-lg-4">
              <p className="eyebrow reveal">Welcome to Our School</p>
              <h2 id="about-title" className="section-title reveal">Where Knowledge Meets Character</h2>
              <span className="gold-rule reveal" aria-hidden="true" />
              <p className="lead-serif reveal">
                For over {years} years, {school.name} has guided children from Class 1 to Class 10 with
                care, high expectations and a deep respect for every learner.
              </p>
              <p className="reveal">
                Our classrooms balance strong academics with the qualities that shape a life well lived:
                discipline, curiosity, kindness and the confidence to speak up. Small class sizes and dedicated
                mentors ensure no child goes unnoticed, while sport, the arts and service give every student room
                to discover their strengths.
              </p>
              <ul className="pillars reveal" aria-label="Our focus">
                {pillars.map((p) => <li key={p}>{p}</li>)}
              </ul>

              <a href="#principal" className="signature-card reveal">
                <span className="signature-avatar">
                  <Img src={images.principal.src} alt="" maxW={480} sizes="64px" />
                </span>
                <span>
                  <span className="signature-label">Principal's Message</span>
                  <span className="signature-name">{principal.name}</span>
                </span>
                <Icon name="arrowRight" size={18} className="ms-auto" />
              </a>

              <a href="#principal" className="btn-x btn-navy reveal">Discover Our Story</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
