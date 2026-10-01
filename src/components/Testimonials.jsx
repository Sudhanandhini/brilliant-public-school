import { useCallback, useEffect, useRef, useState } from 'react';
import { testimonials } from '../data/siteData';
import SectionHeading from './SectionHeading';
import Img from './Img';
import Icon from './Icon';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const n = testimonials.length;
  const go = useCallback((d) => setI((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [paused, go]);

  const t = testimonials[i];

  return (
    <section className="section bg-white testimonials" aria-labelledby="testimonials-title">
      <div className="container-xl">
        <SectionHeading
          id="testimonials-title"
          center
          eyebrow="Voices of Our Community"
          title="What Parents, Students and Alumni Say"
        />

        <div className="t-wrap reveal"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current == null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}>
          <span className="t-quote-mark" aria-hidden="true">“</span>
          <figure className="t-slide" key={i} aria-live={paused ? 'polite' : 'off'}>
            <span className="t-type">{t.type}</span>
            <blockquote className="t-quote"><p>{t.quote}</p></blockquote>
            <figcaption className="t-author">
              <span className="t-avatar"><Img src={t.avatar} alt="" maxW={480} sizes="64px" /></span>
              <span>
                <span className="t-name">{t.name}</span>
                <span className="t-role">{t.role}</span>
              </span>
            </figcaption>
          </figure>

          <div className="t-controls">
            <button type="button" className="t-arrow" onClick={() => go(-1)} aria-label="Previous testimonial">
              <Icon name="arrowLeft" size={18} />
            </button>
            <div className="t-dots">
              {testimonials.map((x, k) => (
                <button key={x.name} type="button" className={`t-dot${k === i ? ' active' : ''}`}
                  onClick={() => setI(k)} aria-label={`Show testimonial ${k + 1} of ${n}`} aria-current={k === i} />
              ))}
            </div>
            <button type="button" className="t-arrow" onClick={() => go(1)} aria-label="Next testimonial">
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
