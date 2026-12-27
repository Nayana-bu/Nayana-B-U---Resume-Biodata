import { Check, Copy, ExternalLink, Loader2, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import type { ProfileData } from '../data/profileData';
import { validateContactForm, type ValidationErrors } from '../lib/jqueryHelpers';

interface ContactPageProps {
  profile: ProfileData;
}

type SubmitState = 'idle' | 'sending' | 'sent' | 'error';

export function ContactPage({ profile }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorNote, setErrorNote] = useState('');
  const [lastDraft, setLastDraft] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const buildMailtoHref = (draft: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    const mailSubject = draft.subject || `Message from ${draft.name || 'Website Visitor'}`;
    const mailBody = `Name: ${draft.name}\nEmail: ${draft.email}\n\n${draft.message}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({ name, email, subject, message });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const draft = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    setLastDraft(draft);
    setSubmitState('sending');
    setErrorNote('');

    try {
      const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: draft.name,
          email: draft.email,
          _replyto: draft.email,
          _subject: `${draft.subject} — via ${profile.name} Website`,
          message: draft.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && (!data || data.success === 'true' || data.success === true)) {
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setErrors({});
        setSubmitState('sent');
      } else {
        setSubmitState('error');
        setErrorNote(
          data?.message ||
            'Direct form delivery could not complete right now. Please use the Email App button below.'
        );
      }
    } catch {
      setSubmitState('error');
      setErrorNote(
        'Could not reach the email delivery service from this browser. Use the Email App button below to send your message directly.'
      );
    }
  };

  const fallbackDraft = lastDraft ?? { name, email, subject, message };

  return (
    <div className="page-enter max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12">
      <div className="mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Contact &amp; Inquiries
        </h1>
        <p className="text-sm text-ink-secondary mt-1.5 max-w-[56ch]">
          {profile.availability}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Direct Contact Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-surface border border-hairline rounded-xl p-6 space-y-5">
            <h2 className="font-display text-xl font-semibold text-ink">
              Direct Details
            </h2>

            <div className="space-y-4 text-sm">
              <div className="pb-4 border-b border-hairline flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-ink hover:text-accent transition-colors truncate block mt-0.5"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-ink-secondary border border-hairline rounded-md hover:text-ink hover:border-ink/30 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pb-4 border-b border-hairline flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">Phone</p>
                  <a
                    href={`tel:${profile.phone}`}
                    className="text-sm font-medium text-ink hover:text-accent transition-colors tabular-nums block mt-0.5"
                  >
                    {profile.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-ink-secondary border border-hairline rounded-md hover:text-ink hover:border-ink/30 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pb-4 border-b border-hairline">
                <p className="text-xs text-ink-muted">Location</p>
                <p className="font-medium text-ink mt-0.5">{profile.location}</p>
              </div>

              <div className="space-y-2 text-xs text-ink-secondary">
                {profile.github && (
                  <p>
                    <span className="text-ink-muted">GitHub: </span>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline break-all"
                    >
                      {profile.github.replace(/^https?:\/\//, '')}
                    </a>
                  </p>
                )}
                {profile.linkedin && (
                  <p>
                    <span className="text-ink-muted">LinkedIn: </span>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline break-all"
                    >
                      {profile.linkedin.replace(/^https?:\/\//, '')}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-surface border border-hairline rounded-xl p-6 text-sm space-y-2">
            <h2 className="font-display text-base font-semibold text-ink">
              How Messages Reach Me
            </h2>
            <p className="text-xs text-ink-secondary leading-relaxed">
              Messages sent through this form are emailed straight to{' '}
              <span className="font-medium text-ink">{profile.email}</span> so you can read and reply directly in your inbox—no database needed.
            </p>
          </div>
        </div>

        {/* Validated Message Form */}
        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-5"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                Send a Message
              </h2>
              <p className="text-xs text-ink-muted mt-1">
                Your message will be delivered directly to {profile.name}&apos;s email inbox.
              </p>
            </div>

            {submitState === 'sent' && (
              <div
                role="status"
                className="p-4 rounded-lg border border-accent/25 bg-accent-soft text-sm text-ink space-y-1"
              >
                <p className="font-medium text-accent">Message sent successfully.</p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Delivered to <span className="font-medium text-ink">{profile.email}</span>. If this is the very first message sent on your live website, open your email inbox and click the one-time activation link from FormSubmit so all future messages arrive automatically.
                </p>
              </div>
            )}

            {submitState === 'error' && (
              <div
                role="alert"
                className="p-4 rounded-lg border border-red-200 bg-red-50 text-sm space-y-3"
              >
                <p className="text-xs text-red-700 leading-relaxed">{errorNote}</p>
                <a
                  href={buildMailtoHref(fallbackDraft)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send via Email App</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    if (submitState !== 'idle') setSubmitState('idle');
                  }}
                  placeholder="Your name"
                  className={`w-full px-3.5 py-2.5 text-sm bg-canvas border rounded-md text-ink placeholder:text-ink-muted/70 focus:bg-surface transition-colors ${
                    errors.name ? 'border-red-500' : 'border-hairline focus:border-accent'
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    if (submitState !== 'idle') setSubmitState('idle');
                  }}
                  placeholder="you@example.com"
                  className={`w-full px-3.5 py-2.5 text-sm bg-canvas border rounded-md text-ink placeholder:text-ink-muted/70 focus:bg-surface transition-colors ${
                    errors.email ? 'border-red-500' : 'border-hairline focus:border-accent'
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-ink mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  if (submitState !== 'idle') setSubmitState('idle');
                }}
                placeholder="Role opportunity, collaboration, or inquiry"
                className={`w-full px-3.5 py-2.5 text-sm bg-canvas border rounded-md text-ink placeholder:text-ink-muted/70 focus:bg-surface transition-colors ${
                  errors.subject ? 'border-red-500' : 'border-hairline focus:border-accent'
                }`}
              />
              {errors.subject && (
                <p className="text-xs text-red-600 mt-1">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-ink mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  if (submitState !== 'idle') setSubmitState('idle');
                }}
                placeholder="Write your message..."
                className={`w-full px-3.5 py-2.5 text-sm bg-canvas border rounded-md text-ink placeholder:text-ink-muted/70 focus:bg-surface transition-colors resize-y ${
                  errors.message ? 'border-red-500' : 'border-hairline focus:border-accent'
                }`}
              />
              {errors.message && (
                <p className="text-xs text-red-600 mt-1">{errors.message}</p>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <a
                href={buildMailtoHref({ name, email, subject, message })}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open in Email App instead</span>
              </a>

              <button
                type="submit"
                disabled={submitState === 'sending'}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {submitState === 'sending' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
