import { useCallback, useEffect, useRef, useState } from 'react';
import { facilities } from '../data/siteData';
import SectionHeading from './SectionHeading';
import Img from './Img';
import Icon from './Icon';

export default function Facilities() {
  const track = useRef(null);
  const [bar, setBar] = useState({ left: 0, width: 30, start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const ratio = el.clientWidth / el.scrollWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    setBar({ width: ratio * 100, left: p * (1 - ratio) * 100, start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
  }, []);

  useEffect(() => {
    const el = track.current;
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; measure(); }); };
    measure();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [measure]);

  const move = (d) => {
    const el = track.current;
    const card = el.querySelector('.fac-card');
    el.scrollBy({ left: d * (card ? card.offsetWidth + 24 : el.clientWidth * 0.8), behavior: 'smooth' });
  };

  // Auto-advance one card every few seconds, looping back to the start.
  // Pauses while the visitor hovers or focuses the slider, and is off
  // for anyone who prefers reduced motion.
  const paused = useRef(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const el = track.current;
    const pause = () => { paused.current = true; };
    const resume = () => { paused.current = false; };
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', resume);
    el.addEventListener('touchstart', pause, { passive: true });
    el.addEventListener('touchend', resume);
    const id = setInterval(() => {
      if (paused.current || document.hidden) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if (el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: 'smooth' });
      else move(1);
    }, 3500);
    return () => {
      clearInterval(id);
      el.removeEventListener('mouseenter', pause);
      el.removeEventListener('mouseleave', resume);
      el.removeEventListener('focusin', pause);
      el.removeEventListener('focusout', resume);
      el.removeEventListener('touchstart', pause);
      el.removeEventListener('touchend', resume);
    };
  }, []);

  return (
    <section id="facilities" className="section bg-cream" aria-labelledby="facilities-title">
      <div className="container-xl">
        <div className="fac-head">
          <SectionHeading
            id="facilities-title"
            eyebrow="School Facilities"
            title="Spaces Built for Learning and Growth"
            intro="Thoughtfully designed spaces where students study, experiment, read, perform and play in safety and comfort."
          />
          <div className="fac-arrows reveal">
            <button type="button" className="circle-btn" onClick={() => move(-1)} disabled={bar.start} aria-label="Previous facilities">
              <Icon name="arrowLeft" size={18} />
            </button>
            <button type="button" className="circle-btn" onClick={() => move(1)} disabled={bar.end} aria-label="Next facilities">
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>

        <div className="fac-track reveal" ref={track} tabIndex={0} role="region" aria-label="Facilities, scroll horizontally">
          {facilities.map((f, i) => (
            <article className="fac-card" key={f.title}>
              <div className="fac-media">
                <Img src={f.image.src} alt={f.image.alt} maxW={800} sizes="(min-width: 992px) 30vw, (min-width: 576px) 45vw, 85vw" />
                <span className="fac-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="fac-body">
                <span className="fac-icon" aria-hidden="true"><Icon name={f.icon} size={22} strokeWidth={1.4} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="fac-progress" aria-hidden="true">
          <span style={{ left: `${bar.left}%`, width: `${bar.width}%` }} />
        </div>
      </div>
    </section>
  );
}
