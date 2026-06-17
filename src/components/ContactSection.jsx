import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { site } from '../data/site';
import Section from './Section';
import Reveal from './Reveal';
import SocialLinks from './SocialLinks';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactSection = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errors, setErrors] = useState({});

  const endpoint = site.formspreeEndpoint;
  const hasRealEmail = site.email && !site.email.startsWith('TODO');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!EMAIL_RE.test(form.email)) e.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // No backend configured → fall back to opening the user's mail client.
    if (!endpoint) {
      if (hasRealEmail) {
        const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
        const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      }
      setStatus('success');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const fieldClass = (name) =>
    `w-full rounded-lg border bg-surface-2/50 px-4 py-3 text-content placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none ${
      errors[name] ? 'border-red-500/70' : 'border-border'
    }`;

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's Connect"
      subtitle="Whether it's about a role, a project, or the best food spots — I'd love to chat."
    >
      <div className="mx-auto max-w-xl">
        <Reveal>
          {status === 'success' ? (
            <div
              role="status"
              className="rounded-2xl border border-accent/50 bg-surface/60 p-8 text-center shadow-glow"
            >
              <p className="text-lg font-semibold text-accent">Thanks for reaching out! 🎉</p>
              <p className="mt-2 text-muted">
                {endpoint
                  ? "Your message is on its way — I'll get back to you soon."
                  : 'Your email draft should be open. Looking forward to it!'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={fieldClass('name')}
                  placeholder="Jane Doe"
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={fieldClass('email')}
                  placeholder="jane@example.com"
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${fieldClass('message')} resize-y`}
                  placeholder="Tell me a bit about what's on your mind…"
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-bg shadow-glow transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? 'Sending…' : (<>Send message <FiSend /></>)}
              </button>

              <p aria-live="polite" className="min-h-[1.25rem] text-center text-sm">
                {status === 'error' && (
                  <span className="text-red-400">
                    Something went wrong. Please email me directly{' '}
                    {hasRealEmail && (
                      <a className="underline" href={`mailto:${site.email}`}>
                        here
                      </a>
                    )}
                    .
                  </span>
                )}
              </p>
            </form>
          )}
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-center gap-4">
          <p className="text-sm text-muted">Or find me around the web:</p>
          <SocialLinks />
        </Reveal>
      </div>
    </Section>
  );
};

export default ContactSection;
