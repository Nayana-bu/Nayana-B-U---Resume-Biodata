import { Check, Copy, Send, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import type { ContactSubmission, ProfileData } from '../data/profileData';
import {
  flashFeedback,
  validateContactForm,
  type ValidationErrors,
} from '../lib/jqueryHelpers';

interface ContactPageProps {
  profile: ProfileData;
  messages: ContactSubmission[];
  onSubmitMessage: (entry: ContactSubmission) => void;
  onDeleteMessage: (id: string) => void;
}

export function ContactPage({
  profile,
  messages,
  onSubmitMessage,
  onDeleteMessage,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [justSent, setJustSent] = useState(false);

  const feedbackRef = useRef<HTMLParagraphElement>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({ name, email, subject, message });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const submission: ContactSubmission = {
      id: `msg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    onSubmitMessage(submission);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setJustSent(true);
    flashFeedback(feedbackRef.current);
  };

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
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-surface border border-hairline rounded-xl p-6 space-y-5">
            <h2 className="font-display text-xl font-semibold text-ink">
              Direct Details
            </h2>

            <div className="space-y-4 text-sm">
              <div className="pb-4 border-b border-hairline flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">Email</p>
                  <p className="font-medium text-ink truncate mt-0.5">{profile.email}</p>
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
                  <p className="text-sm font-medium text-ink tabular-nums mt-0.5">
                    {profile.phone}
                  </p>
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

          {/* Saved Inquiry Log (localStorage) */}
          {messages.length > 0 && (
            <div className="bg-surface border border-hairline rounded-xl p-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-4">
                Saved Messages ({messages.length})
              </h2>
              <div className="space-y-4">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className="pb-4 border-b border-hairline last:border-b-0 last:pb-0 text-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-ink">{m.subject}</p>
                        <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
                          {m.name} · {m.submittedAt}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteMessage(m.id)}
                        aria-label={`Delete message ${m.subject}`}
                        className="text-ink-muted hover:text-ink p-1 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
                      {m.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Validated Message Form */}
        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-ink">
                Send a Message
              </h2>
              <p
                ref={feedbackRef}
                role="status"
                style={{ display: justSent ? 'block' : 'none' }}
                className="text-xs font-medium text-accent"
              >
                Message saved locally.
              </p>
            </div>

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
                }}
                placeholder="Write a brief note..."
                className={`w-full px-3.5 py-2.5 text-sm bg-canvas border rounded-md text-ink placeholder:text-ink-muted/70 focus:bg-surface transition-colors resize-y ${
                  errors.message ? 'border-red-500' : 'border-hairline focus:border-accent'
                }`}
              />
              {errors.message && (
                <p className="text-xs text-red-600 mt-1">{errors.message}</p>
              )}
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <p className="text-xs text-ink-muted">
                Messages are validated and saved locally in this browser.
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
