import { images } from '../../data/siteData';
import { earlyYears } from '../../data/admission';
import AdmissionLayout from '../../components/AdmissionLayout';
import AdmissionHelp from '../../components/AdmissionHelp';
import Img from '../../components/Img';
import Icon from '../../components/Icon';

export default function EarlyYearsAdmissionPage() {
  return (
    <AdmissionLayout eyebrow={`Academic Year ${earlyYears.session}`} intro={earlyYears.intro}>
      <div className="row align-items-center g-4 g-lg-5 mb-5">
        <div className="col-md-6">
          <p className="eyebrow reveal">Admissions Open</p>
          <h2 className="section-title reveal">A joyful first step into school</h2>
          <p className="reveal">
            Our early-years programme helps children settle happily into school life: making friends, building
            routines and discovering the joy of learning through play, stories, music and art.
          </p>
        </div>
        <div className="col-md-6">
          <div className="inner-figure img-wrap reveal">
            <Img src={images.admissions.src} alt={images.admissions.alt} maxW={1200} sizes="(min-width: 992px) 35vw, 100vw" />
            <div className="adm-seal" aria-hidden="true">
              <span className="adm-seal-top">Admissions Open</span>
              <span className="adm-seal-year">{earlyYears.session}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {earlyYears.classes.map((c, i) => (
          <div className="col-md-6" key={c.title}>
            <article className="info-card reveal" style={{ '--d': `${i * 80}ms` }}>
              <span className="feature-icon"><Icon name={c.icon} size={22} strokeWidth={1.3} /></span>
              <p className="eyebrow mb-1">Age: {c.age}</p>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">Why parents choose us</h2>
      <div className="row g-4">
        {earlyYears.highlights.map((h, i) => (
          <div className="col-sm-6" key={h.title}>
            <article className="info-card reveal" style={{ '--d': `${(i % 2) * 80}ms` }}>
              <span className="feature-icon"><Icon name={h.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </article>
          </div>
        ))}
      </div>

      <div className="row g-4 g-lg-5 mt-3">
        <div className="col-md-7">
          <h2 className="section-title reveal">Important dates</h2>
          <table className="data-table reveal">
            <tbody>
              {earlyYears.dates.map((d) => <tr key={d.label}><td>{d.label}</td><td>{d.value}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="col-md-5">
          <h2 className="section-title reveal">Documents</h2>
          <ul className="dot-list reveal">{earlyYears.documents.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </div>

      <AdmissionHelp title="Book a campus visit for your child" />
    </AdmissionLayout>
  );
}
