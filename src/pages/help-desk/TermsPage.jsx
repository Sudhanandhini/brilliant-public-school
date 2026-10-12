import { Link } from 'react-router-dom';
import { school } from '../../data/siteData';
import { terms } from '../../data/helpDesk';
import HelpDeskLayout from '../../components/HelpDeskLayout';

export default function TermsPage() {
  let n = 0;

  return (
    <HelpDeskLayout intro={`Terms for using this website and the services of ${school.name}.`}>
      <p className="lead-serif reveal">
        By using this website or the services of {school.name}, you agree to the terms below. Please read them carefully.
      </p>

      {terms.map((t) => (
        <section key={t.title} className="mt-5">
          <h2 className="section-title reveal">{t.title}</h2>
          <ol className="num-list">
            {t.items.map((it) => {
              n += 1;
              return (
                <li key={it} className="reveal">
                  <span className="num-badge">{String(n).padStart(2, '0')}</span>
                  <p>{it}</p>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <p className="mt-5 reveal">
        See also the <Link to="/admission">Admission Procedure and Terms &amp; Conditions</Link>. For questions about these
        terms, contact the school office on <a href={school.phoneHref}>{school.phone}</a>.
      </p>
    </HelpDeskLayout>
  );
}
