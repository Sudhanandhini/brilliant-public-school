import { Link } from 'react-router-dom';
import { school } from '../data/siteData';
import Logo from './Logo';
import Icon from './Icon';

const quick = [
  { href: '/about', label: 'About' },
  { href: '/#academics', label: 'Academics' },
  { href: '/#facilities', label: 'Facilities' },
  { href: '/#activities', label: 'Activities' },
  { href: '/#gallery', label: 'Gallery' },
  { href: '/help-desk/contact-us', label: 'Contact' }
];
const important = [
  { href: '/#admissions', label: 'Admissions' },
  { href: '#', label: 'Privacy Policy' },
  { href: '/help-desk/terms-and-conditions', label: 'Terms & Conditions' }
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-xl">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <Link to="/" className="brand mb-4">
              <Logo className="brand-logo" />
              <span className="brand-text">
                <span className="brand-name text-white">{school.name}</span>
                <span className="brand-tag">{school.tagline}</span>
              </span>
            </Link>
            <p className="footer-about">
              Since {school.established}, {school.name} has offered education from Class 1 to Class 10, combining
              academic excellence with strong values and a safe, caring environment.
            </p>
            <div className="socials">
              <a href={school.social.facebook} aria-label="Facebook"><Icon name="facebook" size={18} /></a>
              <a href={school.social.instagram} aria-label="Instagram"><Icon name="instagram" size={18} /></a>
              <a href={school.social.youtube} aria-label="YouTube"><Icon name="youtube" size={18} /></a>
            </div>
          </div>

          <nav className="col-6 col-md-4 col-lg-2" aria-label="Quick links">
            <h2 className="footer-title">Quick Links</h2>
            <ul className="footer-links">{quick.map((l) => <li key={l.label}>{l.href.startsWith('/') ? <Link to={l.href}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}</li>)}</ul>
          </nav>

          <nav className="col-6 col-md-4 col-lg-2" aria-label="Important links">
            <h2 className="footer-title">Important</h2>
            <ul className="footer-links">{important.map((l) => <li key={l.label}>{l.href.startsWith('/') ? <Link to={l.href}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}</li>)}</ul>
          </nav>

          <div className="col-md-4 col-lg-4">
            <h2 className="footer-title">Contact</h2>
            <ul className="footer-contact">
              <li><Icon name="pin" size={16} /><span>{school.address}</span></li>
              <li><Icon name="phone" size={16} /><a href={school.phoneHref}>{school.phone}</a></li>
              <li><Icon name="mail" size={16} /><a href={`mailto:${school.email}`}>{school.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="m-0">© 2026 {school.name}. All Rights Reserved.</p>
          <p className="m-0">{school.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
}
