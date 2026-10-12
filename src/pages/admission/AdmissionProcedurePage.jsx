import { school } from '../../data/siteData';
import { procedure } from '../../data/admission';
import AdmissionLayout from '../../components/AdmissionLayout';
import AdmissionHelp from '../../components/AdmissionHelp';
import Icon from '../../components/Icon';

export default function AdmissionProcedurePage() {
  return (
    <AdmissionLayout eyebrow={`Admissions ${school.session}`} intro="How to apply, documents required and terms & conditions.">
      <p className="lead-serif reveal">{procedure.intro}</p>

      <h2 className="section-title mt-5 reveal">Admission procedure</h2>
      <ol className="timeline">
        {procedure.steps.map((s, i) => (
          <li key={s.title} className="reveal" style={{ '--d': `${i * 80}ms` }}>
            <span className="timeline-year">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="row g-4 mt-1">
        <div className="col-md-7">
          <article className="info-card reveal">
            <span className="feature-icon"><Icon name="book" size={22} strokeWidth={1.3} /></span>
            <h3>Documents required</h3>
            <ul className="dot-list">{procedure.documents.map((d) => <li key={d}>{d}</li>)}</ul>
          </article>
        </div>
        <div className="col-md-5">
          <article className="info-card reveal" style={{ '--d': '80ms' }}>
            <span className="feature-icon"><Icon name="cap" size={22} strokeWidth={1.3} /></span>
            <h3>Age criteria</h3>
            <ul className="year-list">
              {procedure.ageCriteria.map((a) => (
                <li key={a.cls}><span className="yr">{a.cls}</span><span>{a.age}</span></li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      <h2 className="section-title mt-5 reveal">Terms &amp; conditions</h2>
      <ol className="num-list">
        {procedure.terms.map((t, i) => (
          <li key={t} className="reveal" style={{ '--d': `${(i % 4) * 60}ms` }}>
            <span className="num-badge">{String(i + 1).padStart(2, '0')}</span>
            <p>{t}</p>
          </li>
        ))}
      </ol>

      <AdmissionHelp />
    </AdmissionLayout>
  );
}
