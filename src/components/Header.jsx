import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { school, navMenu } from '../data/siteData';
import useScrolled from '../hooks/useScrolled';
import Logo from './Logo';
import Icon from './Icon';

// Section anchors ('#x') point at the home page so they also work from inner pages.
const toPath = (href) => (href.startsWith('#') ? `/${href}` : href);
const hrefOf = (item) => toPath(item.href || `#${item.id}`);
const isActive = (item, active) => item.id === active || (item.spy || []).includes(active);
// On inner pages, highlight the top item that owns the current route.
const routeOwner = (pathname) =>
  navMenu.find((l) => [l.href, ...(l.children || []).map((c) => c.href)].some((h) => h && h !== '/' && h.startsWith('/') && pathname.startsWith(h)))?.id;

export default function Header() {
  const compact = useScrolled(60);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const { pathname } = useLocation();
  const [spied, setActive] = useState('home');
  const active = pathname === '/' ? spied : routeOwner(pathname);
  const closeRef = useRef(null);
  const toggleRef = useRef(null);

  // Scroll-spy: highlight the menu item whose section is in the middle of the viewport
  useEffect(() => {
    const ids = navMenu.flatMap((l) => [l.id, ...(l.spy || [])]);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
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

  // Desktop dropdown: Esc closes the open menu and returns focus to its top link
  const onMenuKey = (e) => {
    if (e.key !== 'Escape') return;
    const top = e.currentTarget.querySelector(':scope > a');
    top?.focus();
    e.currentTarget.classList.add('is-dismissed');
  };

  return (
    <>
      <header className={`site-header${compact ? ' is-compact' : ''}`}>
        <div className="container-xl header-inner">
          <Link to="/" className="brand" aria-label={`${school.name}, back to top`}>
            <Logo className="brand-logo" />
          </Link>

          <nav className="main-nav d-none d-xl-block" aria-label="Primary">
          <ul>
            {navMenu.map((l, i) => (
              <li key={l.id} className={l.children ? 'has-menu' : undefined}
                onKeyDown={l.children ? onMenuKey : undefined}
                onMouseLeave={(e) => e.currentTarget.classList.remove('is-dismissed')}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && e.currentTarget.classList.remove('is-dismissed')}>
                <Link to={hrefOf(l)} className={isActive(l, active) ? 'active' : ''}
                  aria-current={isActive(l, active) ? 'location' : undefined}>
                  {l.label}
                  {l.children && <Icon name="chevronDown" size={14} strokeWidth={2} />}
                </Link>
                {l.children && (
                  <ul className={`submenu${i >= navMenu.length - 3 ? ' align-end' : ''}`} aria-label={l.label}>
                    {l.children.map((c) => (
                      <li key={c.label}><Link to={toPath(c.href)} aria-current={c.href === pathname ? 'page' : undefined}>{c.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
          {/* <a href="#admissions" className="btn-x btn-gold header-cta d-none d-md-inline-flex">Admissions Open</a> */}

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
            {navMenu.map((l) => {
              const isOpen = expanded === l.id;
              return (
                <li key={l.id}>
                  <div className="drawer-row">
                    <Link to={hrefOf(l)} onClick={close} className={isActive(l, active) ? 'active' : ''}>
                      {l.label}
                      {!l.children && <Icon name="arrowRight" size={18} />}
                    </Link>
                    {l.children && (
                      <button type="button" className={`drawer-expand${isOpen ? ' open' : ''}`}
                        aria-expanded={isOpen} aria-controls={`sub-${l.id}`}
                        aria-label={`${isOpen ? 'Hide' : 'Show'} ${l.label} pages`}
                        onClick={() => setExpanded(isOpen ? null : l.id)}>
                        <Icon name="chevronDown" size={18} />
                      </button>
                    )}
                  </div>
                  {l.children && (
                    <ul id={`sub-${l.id}`} className="drawer-sub" hidden={!isOpen}>
                      {l.children.map((c) => (
                        <li key={c.label}><Link to={toPath(c.href)} onClick={close} aria-current={c.href === pathname ? 'page' : undefined}>{c.label}</Link></li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <Link to="/#admissions" onClick={close} className="btn-x btn-gold w-100">Admissions Open {school.session}</Link>
        <div className="drawer-contact">
          <a href={school.phoneHref}><Icon name="phone" size={16} />{school.phone}</a>
          <a href={`mailto:${school.email}`}><Icon name="mail" size={16} />{school.email}</a>
        </div>
      </aside>
    </>
  );
}
