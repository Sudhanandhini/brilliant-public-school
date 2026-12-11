import { useState } from 'react';
import { school, images } from '../data/siteData';
import useAutoSlide from '../hooks/useAutoSlide';
import Img from './Img';
import Icon from './Icon';
import SlideBars from './SlideBars';

const DELAY = 6500;

export default function Hero() {
  const slides = images.heroSlides;
  const [paused, setPaused] = useState(false);
  const { index, setIndex, go } = useAutoSlide(slides.length, DELAY, paused);
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" aria-roledescription="carousel">
      <div className="hero-slides">
        {slides.map((s, k) => (
          <div key={s.src} className={`hero-slide${k === index ? ' active' : ''}`} aria-hidden={k !== index}>
            <Img src={s.src} alt={s.alt} eager={k === 0} maxW={2000} />
          </div>
        ))}
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container-xl hero-content">
        <div className="hero-inner">
          <p className="hero-label reveal">Welcome to {school.name}</p>
          <h1 id="hero-title" className="hero-title reveal" style={{ '--d': '120ms' }}>
            Shaping Young Minds for a Brighter Tomorrow
          </h1>
          <p className="hero-text reveal" style={{ '--d': '240ms' }}>
            An inspiring learning environment where academic excellence, character, creativity and confidence come together.
          </p>
          <div className="hero-actions reveal" style={{ '--d': '360ms' }}>
            <a href="#about" className="btn-x btn-gold">Explore Our School <Icon name="arrowRight" size={16} /></a>
            <a href="#admissions" className="btn-x btn-outline-light">Admissions {school.session}</a>
          </div>

          <div className="hero-controls reveal" style={{ '--d': '480ms' }}
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            <button type="button" className="hero-arrow" onClick={() => go(-1)} aria-label="Previous slide">
              <Icon name="arrowLeft" size={18} />
            </button>
            <span className="hero-count" aria-live="polite"><b>{pad(index + 1)}</b> / {pad(slides.length)}</span>
            <button type="button" className="hero-arrow" onClick={() => go(1)} aria-label="Next slide">
              <Icon name="arrowRight" size={18} />
            </button>
            <SlideBars count={slides.length} index={index} onSelect={setIndex} ms={DELAY} className="d-none d-sm-flex" />
          </div>
        </div>
      </div>

      <dl className="hero-strip d-none d-lg-flex">
        <div><dt>Established</dt><dd>{school.established}</dd></div>
        <div><dt>Classes</dt><dd>Nursery to 10</dd></div>
        <div><dt>Location</dt><dd>Hassan</dd></div>
      </dl>

      <a href="#about" className="scroll-cue d-none d-md-block" aria-label="Scroll to About section"><span /></a>
    </section>
  );
}
