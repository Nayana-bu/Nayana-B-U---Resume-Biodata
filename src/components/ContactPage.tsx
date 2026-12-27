import { Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import type { ProfileData } from '../data/profileData';

interface ContactPageProps {
  profile: ProfileData;
}

export function ContactPage({ profile }: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="page-enter max-w-4xl mx-auto px-5 sm:px-8 pt-10 pb-12">
      <div className="mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Contact
        </h1>
        <p className="text-sm text-ink-secondary mt-1.5 max-w-[56ch]">
          {profile.availability}
        </p>
      </div>

      <div className="bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-xl font-semibold text-ink">
          Direct Details
        </h2>

        <div className="space-y-5 text-sm">
          <div className="pb-5 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-ink hover:text-accent transition-colors break-all block mt-0.5"
              >
                {profile.email}
              </a>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(profile.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-ink-secondary border border-hairline rounded-md hover:text-ink hover:border-ink/30 transition-colors cursor-pointer"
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
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="pb-5 border-b border-hairline flex items-center justify-between gap-3">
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-ink-secondary border border-hairline rounded-md hover:text-ink hover:border-ink/30 transition-colors shrink-0 cursor-pointer"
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

          <div className="pb-5 border-b border-hairline">
            <p className="text-xs text-ink-muted">Location</p>
            <p className="font-medium text-ink mt-0.5">{profile.location}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {profile.github && (
              <div>
                <p className="text-xs text-ink-muted">GitHub</p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline break-all font-medium mt-0.5 inline-block"
                >
                  {profile.github.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
            {profile.linkedin && (
              <div>
                <p className="text-xs text-ink-muted">LinkedIn</p>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline break-all font-medium mt-0.5 inline-block"
                >
                  {profile.linkedin.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
