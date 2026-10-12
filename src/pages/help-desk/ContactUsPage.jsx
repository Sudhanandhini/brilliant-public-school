import { Link } from 'react-router-dom';
import { school } from '../../data/siteData';
import { departments } from '../../data/helpDesk';
import HelpDeskLayout from '../../components/HelpDeskLayout';
import Icon from '../../components/Icon';

export default function ContactUsPage() {
  const cards = [
    { icon: 'pin', label: 'School Address', body: <address className="m-0">{school.address}</address> },
    { icon: 'phone', label: 'Phone', body: <a href={school.phoneHref}>{school.phone}</a> },
    { icon: 'mail', label: 'Email', body: <a href={`mailto:${school.email}`}>{school.email}</a> },
    { icon: 'clock', label: 'Office Hours', body: school.hours.map((h) => <span className="d-block" key={h}>{h}</span>) }
  ];

  return (
    <HelpDeskLayout intro="We'd be glad to hear from you. Reach us by phone, email or visit the school office.">
      <div className="row g-4">
        {cards.map((c, i) => (
          <div className="col-sm-6" key={c.label}>
            <article className="info-card contact-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={c.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{c.label}</h3>
              <div className="contact-card-body">{c.body}</div>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">Departments</h2>
      <p className="reveal">Call the school number and ask for the department you need.</p>
      <div className="row g-4">
        {departments.map((d, i) => (
          <div className="col-sm-6" key={d.name}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <h3 className="d-flex align-items-center gap-2"><Icon name={d.icon} size={20} />{d.name}</h3>
              <p>{d.text}</p>
            </article>
          </div>
        ))}
      </div>

      <aside className="help-box reveal">
        <div>
          <h2 className="h4 mb-1">Looking for admission?</h2>
          <p className="mb-0">Fill in the admission enquiry form, or share your feedback with us.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/#contact" className="btn-x btn-gold">Admission Enquiry <Icon name="arrowRight" size={16} /></Link>
          <Link to="/help-desk/feedback" className="btn-x btn-outline-light">Give Feedback</Link>
        </div>
      </aside>
    </HelpDeskLayout>
  );
}
