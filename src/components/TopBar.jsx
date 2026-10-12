import { Link } from 'react-router-dom';
import { school } from '../data/siteData';
import Icon from './Icon';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container-xl topbar-inner">
        <p className="topbar-announce m-0">
          <span className="topbar-dot" aria-hidden="true" />
          <span className="d-none d-sm-inline">Admissions open for</span><span className="d-sm-none">Admissions</span> <strong>{school.session}</strong>
        </p>
        <ul className="topbar-list">
          <li className="d-none d-sm-block">
            <a className="topbar-item" href={school.phoneHref}><Icon name="phone" size={14} />{school.phone}</a>
          </li>
          <li className="d-none d-lg-block">
            <a className="topbar-item" href={`mailto:${school.email}`}><Icon name="mail" size={14} />{school.email}</a>
          </li>
          <li className="d-none d-xl-block">
            <span className="topbar-item"><Icon name="pin" size={14} />{school.shortLocation}</span>
          </li>
          <li><Link className="topbar-apply" to="/#contact">Apply for Admission</Link></li>
        </ul>
      </div>
    </div>
  );
}
