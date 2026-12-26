import { ChevronDown, ChevronUp, ExternalLink, Eye, Pencil, Printer, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CertificationItem, ProfileData, SkillItem } from '../data/profileData';
import { animateSkillBars, togglePanelWithJQuery } from '../lib/jqueryHelpers';

interface ResumePageProps {
  profile: ProfileData;
  onEdit: (tab: 'identity' | 'resume' | 'biodata' | 'certifications') => void;
  onPrint: () => void;
}

type SkillFilter = 'All' | SkillItem['category'];

function ExperienceAccordionItem({
  role,
  company,
  location,
  period,
  summary,
  highlights,
  defaultOpen,
}: {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      return;
    }
    togglePanelWithJQuery(panelRef.current, open);
  }, [open]);

  return (
    <div className="py-5 border-b border-hairline last:border-b-0 print-break-avoid">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-ink">{role}</h3>
          <p className="text-sm text-ink-secondary mt-0.5">
            {company}
            {location && (
              <>
                <span aria-hidden="true" className="mx-2 text-ink-muted">·</span>
                <span className="text-ink-muted">{location}</span>
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs text-ink-muted tabular-nums whitespace-nowrap">
            {period}
          </span>
          {highlights.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={open ? `Collapse details for ${role}` : `Expand details for ${role}`}
              className="no-print inline-flex items-center justify-center w-7 h-7 rounded-md text-ink-muted hover:text-ink hover:bg-canvas transition-colors cursor-pointer"
            >
              {open ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      <p className="text-sm text-ink-secondary leading-relaxed mt-2.5">{summary}</p>

      {highlights.length > 0 && (
        <div
          ref={panelRef}
          style={{ display: defaultOpen ? 'block' : 'none' }}
          className="mt-3 print:!block"
        >
          <ul className="space-y-1.5 text-sm text-ink-secondary list-disc pl-5">
            {highlights.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function ResumePage({ profile, onEdit, onPrint }: ResumePageProps) {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All');
  const [viewingCert, setViewingCert] = useState<CertificationItem | null>(null);
  const skillsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!viewingCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewingCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewingCert]);

  const visibleSkills =
    skillFilter === 'All'
      ? profile.skills
      : profile.skills.filter((s) => s.category === skillFilter);

  useEffect(() => {
    animateSkillBars(skillsContainerRef.current);
  }, [skillFilter, profile.skills]);

  return (
    <div className="page-enter max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-12">
      {/* Page Toolbar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Curriculum Vitae
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Honest student profile ready for screen review or A4 printing.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onEdit('resume')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-ink bg-surface border border-hairline rounded-md hover:border-ink/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit Details</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print Resume</span>
          </button>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <article className="print-sheet bg-surface border border-hairline rounded-xl p-6 sm:p-10 md:p-12">
        {/* Sheet Header */}
        <header className="pb-7 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
              {profile.name}
            </h2>
            <p className="text-base text-accent font-medium mt-1.5">{profile.headline}</p>
            <p className="text-xs text-ink-muted mt-2">{profile.location}</p>
          </div>

          <div className="flex flex-col sm:items-end gap-1 text-xs text-ink-secondary tabular-nums">
            <a href={`mailto:${profile.email}`} className="hover:text-accent transition-colors">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="hover:text-accent transition-colors">
              {profile.phone}
            </a>
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-muted hover:text-accent transition-colors"
              >
                <span>{profile.linkedin.replace(/^https?:\/\//, '')}</span>
                <ExternalLink className="w-3 h-3 no-print" aria-hidden="true" />
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-muted hover:text-accent transition-colors"
              >
                <span>{profile.github.replace(/^https?:\/\//, '')}</span>
                <ExternalLink className="w-3 h-3 no-print" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Career Objective */}
        <section className="py-7 border-b border-hairline print-break-avoid">
          <h3 className="font-display text-lg font-semibold text-ink mb-2.5">
            Career Objective
          </h3>
          <p className="text-sm text-ink-secondary leading-relaxed max-w-[78ch]">
            {profile.objective}
          </p>
        </section>

        {/* Academic Qualifications */}
        <section className="py-7 border-b border-hairline print-break-avoid">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h3 className="font-display text-lg font-semibold text-ink">
              Education
            </h3>
            <button
              type="button"
              onClick={() => onEdit('resume')}
              className="no-print text-xs font-medium text-accent hover:text-accent-hover cursor-pointer"
            >
              Add college details
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs text-ink-muted font-medium">
                  <th className="py-2.5 pr-4 font-medium">Program / Qualification</th>
                  <th className="py-2.5 pr-4 font-medium">Institution</th>
                  <th className="py-2.5 pr-4 font-medium whitespace-nowrap">Year</th>
                  <th className="py-2.5 text-right font-medium whitespace-nowrap">Score</th>
                </tr>
              </thead>
              <tbody>
                {profile.education.map((edu) => (
                  <tr key={edu.id} className="border-b border-hairline/70 last:border-b-0">
                    <td className="py-3.5 pr-4 font-medium text-ink align-top">
                      {edu.degree}
                    </td>
                    <td className="py-3.5 pr-4 text-ink-secondary align-top">
                      <div>{edu.institution || '—'}</div>
                      {edu.boardOrUniversity && (
                        <div className="text-xs text-ink-muted mt-0.5">{edu.boardOrUniversity}</div>
                      )}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-ink-muted tabular-nums whitespace-nowrap align-top">
                      {edu.year}
                    </td>
                    <td className="py-3.5 text-right text-xs font-medium text-ink tabular-nums whitespace-nowrap align-top">
                      {edu.score || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="py-7 border-b border-hairline print-break-avoid">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <h3 className="font-display text-lg font-semibold text-ink">
              Technical Skills &amp; Learning Focus
            </h3>

            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="no-print inline-flex items-center gap-1 p-1 bg-canvas rounded-lg self-start"
            >
              {(['All', 'Programming', 'Web', 'Goals'] as SkillFilter[]).map((cat) => {
                const active = skillFilter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSkillFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={skillsContainerRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4"
          >
            {visibleSkills.map((skill) => (
              <div key={skill.id}>
                <div className="flex items-baseline justify-between gap-2 text-sm mb-1.5">
                  <span className="font-medium text-ink">{skill.name}</span>
                  <span className="text-xs text-ink-muted">
                    {skill.category} · {skill.levelLabel}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-canvas rounded-full overflow-hidden">
                  <div
                    data-skill-level={skill.level}
                    className="h-full bg-accent rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience (honest fresher state) */}
        <section className="py-7 border-b border-hairline print-break-avoid">
          <h3 className="font-display text-lg font-semibold text-ink mb-2">
            Experience
          </h3>

          {profile.experience.length === 0 ? (
            <div className="py-3 text-sm text-ink-secondary leading-relaxed">
              <p className="font-medium text-ink">Fresher / Student Learner</p>
              <p className="mt-1">
                No formal work experience yet. Currently focused on strengthening core programming fundamentals in Python, Java, and C while preparing for a career in AI engineering.
              </p>
            </div>
          ) : (
            <div>
              {profile.experience.map((exp, idx) => (
                <ExperienceAccordionItem
                  key={exp.id}
                  role={exp.role}
                  company={exp.company}
                  location={exp.location}
                  period={exp.period}
                  summary={exp.summary}
                  highlights={exp.highlights}
                  defaultOpen={idx === 0}
                />
              ))}
            </div>
          )}
        </section>

        {/* Certifications */}
        <section className="pt-7 print-break-avoid">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="font-display text-lg font-semibold text-ink">
              Certifications
            </h3>
            <button
              type="button"
              onClick={() => onEdit('certifications')}
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Upload certificate</span>
            </button>
          </div>

          {profile.certifications.length === 0 ? (
            <div className="p-5 rounded-lg border border-dashed border-hairline bg-canvas/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-ink-muted">
                No certifications uploaded yet. Add certificates for Python, Java, C, or AI/ML courses.
              </p>
              <button
                type="button"
                onClick={() => onEdit('certifications')}
                className="no-print inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-ink bg-surface border border-hairline rounded-md hover:border-ink/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Certificate</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {profile.certifications.map((cert) => {
                const isImage =
                  cert.fileDataUrl &&
                  !(
                    cert.fileType === 'application/pdf' ||
                    cert.fileDataUrl.startsWith('data:application/pdf')
                  );
                return (
                  <div key={cert.id} className="pt-3 border-t border-hairline flex flex-col">
                    {isImage && (
                      <button
                        type="button"
                        onClick={() => setViewingCert(cert)}
                        aria-label={`Preview ${cert.title}`}
                        className="no-print mb-3 aspect-[16/11] w-full overflow-hidden rounded-md border border-hairline bg-canvas group cursor-pointer"
                      >
                        <img
                          src={cert.fileDataUrl}
                          alt={cert.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </button>
                    )}
                    <p className="text-xs text-ink-muted tabular-nums">
                      {cert.year || '—'}
                      {cert.issuer && (
                        <>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{cert.issuer}</span>
                        </>
                      )}
                    </p>
                    <p className="text-sm font-medium text-ink mt-1.5 leading-snug">
                      {cert.title}
                    </p>
                    {cert.credentialId && (
                      <p className="text-[11px] text-ink-muted mt-1 tabular-nums">
                        ID: {cert.credentialId}
                      </p>
                    )}
                    {cert.fileDataUrl && (
                      <button
                        type="button"
                        onClick={() => setViewingCert(cert)}
                        className="no-print mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors self-start cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View certificate</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </article>

      {/* In-page Certificate Viewer Modal */}
      {viewingCert && viewingCert.fileDataUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px]"
          onClick={() => setViewingCert(null)}
        >
          <div
            className="bg-surface border border-hairline rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-hairline flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <h2 id="cert-modal-title" className="font-display text-lg font-semibold text-ink truncate">
                  {viewingCert.title}
                </h2>
                <p className="text-xs text-ink-muted">
                  {[viewingCert.issuer, viewingCert.year].filter(Boolean).join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingCert(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-ink-secondary hover:text-ink hover:bg-canvas transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 bg-canvas flex items-center justify-center min-h-[320px]">
              {viewingCert.fileType === 'application/pdf' ||
              viewingCert.fileDataUrl.startsWith('data:application/pdf') ? (
                <iframe
                  title={viewingCert.title}
                  src={viewingCert.fileDataUrl}
                  className="w-full h-[65vh] rounded-md border border-hairline bg-white"
                />
              ) : (
                <img
                  src={viewingCert.fileDataUrl}
                  alt={viewingCert.title}
                  className="max-w-full max-h-[70vh] object-contain rounded-md border border-hairline bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
