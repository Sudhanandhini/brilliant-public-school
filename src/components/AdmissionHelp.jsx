import { Link } from 'react-router-dom';
import { school } from '../data/siteData';
import Icon from './Icon';

/** Call-to-action box closing each Admission page. */
export default function AdmissionHelp({ title = 'Have a question about admissions?' }) {
  return (
    <aside className="help-box reveal">
      <div>
        <h2 className="h4 mb-1">{title}</h2>
        <p className="mb-0">
          Call the admissions office on <a href={school.phoneHref}>{school.phone}</a> or write to{' '}
          <a href={`mailto:${school.email}`}>{school.email}</a>.
        </p>
      </div>
      <Link to="/#contact" className="btn-x btn-gold">Enquire Now <Icon name="arrowRight" size={16} /></Link>
    </aside>
  );
}
