'use client';

import { useState } from 'react';
import Icon from './Icon';
import { profile } from '@/lib/data';

const initial = { name: '', email: '', subject: '', message: '', company: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.';
  if (!v.subject.trim()) e.subject = 'Please add a subject.';
  if (v.message.trim().length < 10) e.message = 'Please write a short message (at least 10 characters).';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverMsg, setServerMsg] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      setStatus('success');
      setValues(initial);
    } catch (err) {
      setStatus('error');
      setServerMsg(err.message);
    }
  };

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'field--error' : ''}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      {props.textarea ? (
        <textarea
          id={`f-${name}`}
          name={name}
          rows={5}
          value={values[name]}
          onChange={onChange}
          placeholder={props.placeholder}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `e-${name}` : props.hint ? `h-${name}` : undefined}
        />
      ) : (
        <input
          id={`f-${name}`}
          name={name}
          type={props.type || 'text'}
          autoComplete={props.autoComplete}
          value={values[name]}
          onChange={onChange}
          placeholder={props.placeholder}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `e-${name}` : props.hint ? `h-${name}` : undefined}
        />
      )}
      {errors[name]
        ? <p className="field__error" id={`e-${name}`}>{errors[name]}</p>
        : props.hint && <p className="field__hint" id={`h-${name}`}>{props.hint}</p>}
    </div>
  );

  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner">
        <div className="contact__copy" data-reveal>
          <p className="eyebrow">Let&apos;s Work Together</p>
          <h2 className="contact__title">
            Have a Shopify Project <em>in Mind?</em>
          </h2>
          <p className="contact__lead">
            Whether you need a custom Shopify section, a complete storefront, a high-converting landing page,
            or help improving your existing store, let&apos;s make it happen.
          </p>

          <ul className="contact__links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <span className="contact__icon"><Icon name="mail" /></span>
                <span><small>Email</small>{profile.email}</span>
                <Icon name="arrowUpRight" size={18} className="contact__arrow" />
              </a>
            </li>
            {profile.phone && (
              <>
                <li>
                  <a href={`https://wa.me/${profile.phone}`} target="_blank" rel="noopener noreferrer">
                    <span className="contact__icon"><Icon name="whatsapp" /></span>
                    <span><small>WhatsApp</small>{profile.phoneDisplay}</span>
                    <Icon name="arrowUpRight" size={18} className="contact__arrow" />
                  </a>
                </li>
                <li>
                  <a href={`viber://chat?number=%2B${profile.phone}`}>
                    <span className="contact__icon"><Icon name="viber" /></span>
                    <span><small>Viber</small>{profile.phoneDisplay}</span>
                    <Icon name="arrowUpRight" size={18} className="contact__arrow" />
                  </a>
                </li>
              </>
            )}
            {profile.linkedin && (
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <span className="contact__icon"><Icon name="linkedin" /></span>
                  <span><small>LinkedIn</small>{profile.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\//, '').replace(/\/$/, '')}</span>
                  <Icon name="arrowUpRight" size={18} className="contact__arrow" />
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="contact__form-wrap" data-reveal style={{ '--d': '120ms' }}>
          {status === 'success' ? (
            <div className="form-state form-state--success" role="status">
              <span className="form-state__icon"><Icon name="check" size={26} /></span>
              <h3>Message sent. Thank you!</h3>
              <p>I&apos;ve received your message and will get back to you as soon as possible, usually within 1–2 business days.</p>
              <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__row">
                {field('name', 'Your name', { autoComplete: 'name', placeholder: 'e.g. Maria Santos' })}
                {field('email', 'Your email', { type: 'email', autoComplete: 'email', placeholder: 'you@company.com', hint: 'So I can reply to you.' })}
              </div>
              {field('subject', 'What do you need?', { placeholder: 'e.g. Custom Shopify section' })}
              {field('message', 'Project details', { textarea: true, placeholder: 'Tell me about your project, timeline and goals…' })}

              {/* Honeypot field for bots — hidden from people */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="f-company">Company</label>
                <input id="f-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
              </div>

              {status === 'error' && (
                <div className="form-alert" role="alert">
                  <Icon name="alert" size={18} />
                  <p>
                    {serverMsg} You can also email me directly at{' '}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </p>
                </div>
              )}

              <button type="submit" className="btn btn--primary btn--block" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <><span className="spinner" aria-hidden="true" /> Sending…</>
                ) : (
                  <>Let&apos;s Work Together <Icon name="arrow" size={18} /></>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
