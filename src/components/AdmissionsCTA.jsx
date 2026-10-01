import { school, images, admissionSteps } from '../data/siteData';
import Img from './Img';
import Icon from './Icon';

export default function AdmissionsCTA() {
  return (
    <section id="admissions" className="admissions" aria-labelledby="cta-title">
      <div className="container-xl">
        <div className="adm-card reveal">
          <div className="adm-media">
            <Img src={images.admissions.src} alt={images.admissions.alt} maxW={1200} sizes="(min-width: 992px) 42vw, 100vw" />
            <div className="adm-seal" aria-hidden="true">
              <span className="adm-seal-top">Admissions Open</span>
              <span className="adm-seal-year">{school.session}</span>
            </div>
          </div>

          <div className="adm-content">
            <p className="eyebrow">Admissions {school.session}</p>
            <h2 id="cta-title">Begin Your Child's Journey With Us</h2>
            <p className="adm-lead">
              Give your child an environment where curiosity is encouraged, talent is nurtured and character is built.
              Admissions are open for Classes 1 to 10.
            </p>

            <ol className="adm-steps" aria-label="Admission process">
              {admissionSteps.map((s, k) => (
                <li key={s.title}>
                  <span className="adm-step-num" aria-hidden="true">{k + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="adm-actions">
              <a href="#contact" className="btn-x btn-gold">Apply for Admission <Icon name="arrowRight" size={16} /></a>
              <a href="#contact" className="btn-x btn-outline-light">Contact the School</a>
            </div>
            <p className="adm-help">
              <Icon name="phone" size={16} /> Admissions helpline: <a href={school.phoneHref}>{school.phone}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
