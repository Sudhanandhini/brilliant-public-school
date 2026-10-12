import { useState } from 'react';
import { school } from '../data/siteData';
import Icon from './Icon';

const CLASSES = Array.from({ length: 10 }, (_, k) => `Class ${k + 1}`);
const EMPTY = { parent: '', student: '', grade: '', phone: '', email: '', message: '' };

function validate(v) {
  const e = {};
  if (!v.parent.trim()) e.parent = 'Enter the parent or guardian name.';
  if (!v.student.trim()) e.student = "Enter the student's name.";
  if (!v.grade) e.grade = 'Select the class you are applying for.';
  const digits = v.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a valid 10-digit phone number.';
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address, or leave it blank.';
  return e;
}

export function Field({ id, label, required, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required && <span className="req" aria-hidden="true"> *</span>}</label>
      {children}
      {error && <p className="field-error" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const a11y = (name) => ({
    id: `f-${name}`, name, value: values[name], onChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `f-${name}-err` : undefined
  });

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = validate(values);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { form.elements[first].focus(); return; }

    setStatus('sending');
    try {
      if (school.enquiryEndpoint) {
        const res = await fetch(school.enquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values)
        });
        if (!res.ok) throw new Error(res.statusText);
      } else {
        await new Promise((r) => setTimeout(r, 700)); // demo mode
      }
      setStatus('success');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section bg-cream" aria-labelledby="contact-title">
      <div className="container-xl">
        <div className="row g-4 g-lg-5 contact-row">
          <div className="col-lg-5 contact-info">
            <p className="eyebrow reveal">Contact Us</p>
            <h2 id="contact-title" className="section-title reveal">Visit Our Campus</h2>
            <p className="section-intro reveal">
              We'd be glad to show you around. Call ahead to schedule a campus tour with our admissions team.
            </p>

            <ul className="contact-list reveal">
              <li>
                <span className="ci-icon"><Icon name="pin" /></span>
                <span><span className="ci-label">School Address</span><address className="ci-value m-0">{school.address}</address></span>
              </li>
              <li>
                <span className="ci-icon"><Icon name="phone" /></span>
                <span><span className="ci-label">Phone</span><a className="ci-value" href={school.phoneHref}>{school.phone}</a></span>
              </li>
              <li>
                <span className="ci-icon"><Icon name="mail" /></span>
                <span><span className="ci-label">Email</span><a className="ci-value" href={`mailto:${school.email}`}>{school.email}</a></span>
              </li>
              <li>
                <span className="ci-icon"><Icon name="clock" /></span>
                <span><span className="ci-label">Office Hours</span>{school.hours.map((h) => <span className="ci-value d-block" key={h}>{h}</span>)}</span>
              </li>
            </ul>

            <div className="map-frame reveal">
              <iframe title={`Map showing ${school.name}`} src={school.mapEmbed} loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>

          <div className="col-lg-7">
            <form className="form-card reveal" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
              <h3 id="form-title">Admission Enquiry</h3>
              <p className="form-intro">Share a few details and our admissions office will contact you within one working day.</p>

              <div className="row g-0 gx-md-4">
                <div className="col-md-6">
                  <Field id="f-parent" label="Parent Name" required error={errors.parent}>
                    <input className="input" type="text" autoComplete="name" {...a11y('parent')} />
                  </Field>
                </div>
                <div className="col-md-6">
                  <Field id="f-student" label="Student Name" required error={errors.student}>
                    <input className="input" type="text" autoComplete="off" {...a11y('student')} />
                  </Field>
                </div>
                <div className="col-md-6">
                  <Field id="f-grade" label="Class Applying For" required error={errors.grade}>
                    <select className="input" {...a11y('grade')}>
                      <option value="">Select a class</option>
                      {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </Field>
                </div>
                <div className="col-md-6">
                  <Field id="f-phone" label="Phone Number" required error={errors.phone}>
                    <input className="input" type="tel" inputMode="tel" autoComplete="tel" {...a11y('phone')} />
                  </Field>
                </div>
                <div className="col-12">
                  <Field id="f-email" label="Email" error={errors.email}>
                    <input className="input" type="email" autoComplete="email" {...a11y('email')} />
                  </Field>
                </div>
              </div>
              <div className="field field-grow">
                <label htmlFor="f-message">Message</label>
                <textarea className="input" rows={4} {...a11y('message')} />
              </div>

              <button type="submit" className="btn-x btn-navy align-self-start" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Submit Enquiry'}
              </button>

              <div aria-live="polite">
                {status === 'success' && (
                  <p className="form-status">Enquiry submitted. Our admissions office will call you within one working day.</p>
                )}
                {status === 'error' && (
                  <p className="form-status is-error">
                    The enquiry could not be sent. Please try again, or call us on {school.phone}.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
