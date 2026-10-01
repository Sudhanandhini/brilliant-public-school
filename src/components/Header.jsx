import { useEffect, useRef, useState } from 'react';
import { school, navLinks } from '../data/siteData';
import useScrolled from '../hooks/useScrolled';
import Logo from './Logo';
import Icon from './Icon';

export default function Header() {
  const compact = useScrolled(60);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const closeRef = useRef(null);
  const toggleRef = useRef(null);

  // Scroll-spy: highlight the section in the middle of the viewport
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Drawer: lock scroll, focus management, Esc to close
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`site-header${compact ? ' is-compact' : ''}`}>
        <div className="container-xl header-inner">
          <a href="#home" className="brand" aria-label={`${school.name}, back to top`}>
            <Logo className="brand-logo" />
            <span className="brand-text">
              <span className="brand-name">{school.name}</span>
              <span className="brand-tag">{school.tagline}</span>
            </span>
          </a>

          <nav className="main-nav d-none d-xl-block" aria-label="Primary">
            <ul>
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={active === l.id ? 'active' : ''} aria-current={active === l.id ? 'location' : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#admissions" className="btn-x btn-gold header-cta d-none d-xxl-inline-flex">Admissions Open</a>

          <button ref={toggleRef} type="button" className="nav-toggle d-xl-none" aria-label="Open menu"
            aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen(true)}>
            <Icon name="menu" size={22} />
          </button>
        </div>
      </header>

      <div className={`drawer-backdrop${open ? ' show' : ''}`} onClick={close} aria-hidden="true" />
      <aside id="mobile-drawer" className={`drawer${open ? ' open' : ''}`} aria-label="Mobile navigation">
        <div className="drawer-head">
          <span className="brand">
            <Logo className="brand-logo" />
            <span className="brand-text"><span className="brand-name text-white">{school.name}</span></span>
          </span>
          <button ref={closeRef} type="button" className="nav-toggle is-dark" aria-label="Close menu" onClick={close}>
            <Icon name="close" size={22} />
          </button>
        </div>
        <nav className="drawer-nav" aria-label="Mobile">
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={close} className={active === l.id ? 'active' : ''}>
                  {l.label}
                  <Icon name="arrowRight" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#admissions" onClick={close} className="btn-x btn-gold w-100">Admissions Open {school.session}</a>
        <div className="drawer-contact">
          <a href={school.phoneHref}><Icon name="phone" size={16} />{school.phone}</a>
          <a href={`mailto:${school.email}`}><Icon name="mail" size={16} />{school.email}</a>
        </div>
      </aside>
    </>
  );
}
