import { useState } from 'react';
import { school } from '../../data/siteData';
import { feedbackTopics, feedbackRoles } from '../../data/helpDesk';
import HelpDeskLayout from '../../components/HelpDeskLayout';
import { Field } from '../../components/Contact';
import Icon from '../../components/Icon';

const EMPTY = { name: '', role: '', phone: '', email: '', topic: '', rating: 0, message: '' };
const RATING_LABELS = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Enter your name.';
  if (!v.role) e.role = 'Select who you are.';
  const digits = v.phone.replace(/\D/g, '');
  if (v.phone && (digits.length < 10 || digits.length > 13)) e.phone = 'Enter a valid 10-digit phone number, or leave it blank.';
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address, or leave it blank.';
  if (!v.topic) e.topic = 'Select a topic.';
  if (!v.message.trim()) e.message = 'Write your feedback.';
  return e;
}

export default function FeedbackPage() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };
  const a11y = (name) => ({
    id: `fb-${name}`, name, value: values[name], onChange: (e) => set(name, e.target.value),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `fb-${name}-err` : undefined
  });

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = validate(values);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { form.elements[first]?.focus(); return; }

    setStatus('sending');
    try {
      if (school.feedbackEndpoint) {
        const res = await fetch(school.feedbackEndpoint, {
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
    <HelpDeskLayout intro="Your suggestions help us improve. Tell us what we are doing well and what we can do better.">
      <form className="form-card reveal" onSubmit={onSubmit} noValidate aria-labelledby="fb-title">
        <h2 id="fb-title" className="h3">Share your feedback</h2>
        <p className="form-intro">Fields marked * are required. Phone and email are optional, but help us reply to you.</p>

        <div className="row g-0 gx-md-4">
          <div className="col-md-6">
            <Field id="fb-name" label="Your Name" required error={errors.name}>
              <input className="input" type="text" autoComplete="name" {...a11y('name')} />
            </Field>
          </div>
          <div className="col-md-6">
            <Field id="fb-role" label="I am a" required error={errors.role}>
              <select className="input" {...a11y('role')}>
                <option value="">Select</option>
                {feedbackRoles.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </Field>
          </div>
          <div className="col-md-6">
            <Field id="fb-phone" label="Phone Number" error={errors.phone}>
              <input className="input" type="tel" inputMode="tel" autoComplete="tel" {...a11y('phone')} />
            </Field>
          </div>
          <div className="col-md-6">
            <Field id="fb-email" label="Email" error={errors.email}>
              <input className="input" type="email" autoComplete="email" {...a11y('email')} />
            </Field>
          </div>
          <div className="col-md-6">
            <Field id="fb-topic" label="Feedback About" required error={errors.topic}>
              <select className="input" {...a11y('topic')}>
                <option value="">Select a topic</option>
                {feedbackTopics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
          </div>
          <div className="col-md-6">
            <fieldset className="field rating">
              <legend>Overall Rating</legend>
              <div className="rating-stars">
                {RATING_LABELS.map((label, k) => (
                  <button key={label} type="button" className={values.rating > k ? 'active' : undefined}
                    aria-pressed={values.rating === k + 1} aria-label={`${k + 1} star${k ? 's' : ''}: ${label}`}
                    onClick={() => set('rating', values.rating === k + 1 ? 0 : k + 1)}>
                    <Icon name="star" size={26} />
                  </button>
                ))}
                <span className="rating-label">{values.rating ? RATING_LABELS[values.rating - 1] : 'Optional'}</span>
              </div>
            </fieldset>
          </div>
        </div>

        <Field id="fb-message" label="Your Feedback" required error={errors.message}>
          <textarea className="input" rows={5} {...a11y('message')} />
        </Field>

        <button type="submit" className="btn-x btn-navy align-self-start" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Submit Feedback'}
        </button>

        <div aria-live="polite">
          {status === 'success' && <p className="form-status">Thank you! Your feedback has been received.</p>}
          {status === 'error' && (
            <p className="form-status is-error">The feedback could not be sent. Please try again, or call us on {school.phone}.</p>
          )}
        </div>
      </form>
    </HelpDeskLayout>
  );
}
