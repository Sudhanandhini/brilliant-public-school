import { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { pageBanners } from '../data/pageBanners';
import useReveal from '../hooks/useReveal';
import Img from './Img';
import ScrollProgress from './ScrollProgress';
import TopBar from './TopBar';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Icon from './Icon';

/**
 * Shared shell for inner pages: banner, breadcrumb, sidebar menu and page content.
 * `section` = { label, path, pages: [{ path, label, title }] } — the menu group the page belongs to.
 */
export default function InnerLayout({ section, eyebrow = section.label, intro, bannerImage, children }) {
  const { pathname } = useLocation();
  const page = section.pages.find((p) => p.path === pathname);
  const title = page?.title || section.label;
  const bg = bannerImage || pageBanners[section.path];

  useEffect(() => {
    document.title = `${title} | Brilliant Public School`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <ScrollProgress />
      <TopBar />
      <Header />

      <main id="main">
        <section className="page-banner">
          {bg && (
            <div className="page-banner-bg" aria-hidden="true">
              <Img src={bg.src} alt="" eager maxW={2000} sizes="100vw" />
            </div>
          )}
          <span className="page-banner-orb" aria-hidden="true" />
          <div className="container-xl page-banner-inner">
            <nav aria-label="Breadcrumb">
              <ol className="crumbs">
                <li><Link to="/">Home</Link></li>
                {page?.path === section.path
                  ? <li aria-current="page">{section.label}</li>
                  : <li><Link to={section.path}>{section.label}</Link></li>}
                {page && page.path !== section.path && <li aria-current="page">{page.label}</li>}
              </ol>
            </nav>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            {intro && <p className="page-banner-intro">{intro}</p>}
          </div>
        </section>

        <section className="section inner-section">
          <div className="container-xl">
            <div className="row g-4 g-lg-5">
              <aside className="col-lg-3 order-2 order-lg-1">
                <nav className="side-nav" aria-label={`${section.label} pages`}>
                  <p className="side-nav-title">{section.label}</p>
                  <ul>
                    {section.pages.map((p) => (
                      <li key={p.path}>
                        <NavLink to={p.path} end className={({ isActive }) => (isActive ? 'active' : undefined)}>
                          {p.label}
                          <Icon name="arrowRight" size={16} />
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
              <div className="col-lg-9 order-1 order-lg-2">
                {/* key remounts content per page so reveal animations re-run */}
                <RevealArea key={pathname}>{children}</RevealArea>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

function RevealArea({ children }) {
  useReveal();
  return <div className="inner-content">{children}</div>;
}
