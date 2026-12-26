import { ArrowRight, ExternalLink, FileText, IdCard, Mail, Pencil } from 'lucide-react';
import type { PageId, ProfileData } from '../data/profileData';

interface HomePageProps {
  profile: ProfileData;
  onNavigate: (page: PageId) => void;
  onSelectProject: (projectId: string) => void;
  onEditIdentity: () => void;
}

export function HomePage({
  profile,
  onNavigate,
  onSelectProject,
  onEditIdentity,
}: HomePageProps) {
  const featuredProjects = profile.projects.filter((p) => p.featured).slice(0, 2);

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-12 md:pt-16 md:pb-14">
        <div className="max-w-3xl py-2">
          <p className="text-xs text-ink-muted tracking-normal">
            {profile.location}
            <span aria-hidden="true" className="mx-2">·</span>
            <span>Resume &amp; Biodata</span>
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.08] text-ink mt-5">
            {profile.name}
          </h1>

          <p className="text-lg sm:text-xl text-accent font-medium mt-3">
            {profile.headline}
          </p>

          <p className="text-base text-ink-secondary leading-relaxed max-w-[62ch] mt-6">
            {profile.shortBio}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-secondary">
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-accent transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-accent transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-accent transition-colors"
            >
              {profile.email}
            </a>
          </div>

          <div className="mt-10 pt-8 border-t border-hairline flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Resume</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('biodata')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-ink bg-surface border border-hairline rounded-md hover:border-ink/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Biodata</span>
            </button>

            <button
              type="button"
              onClick={onEditIdentity}
              className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Edit details</span>
            </button>
          </div>
        </div>

        {/* Full-width 4-Column Key Facts Strip */}
        <div className="mt-12 pt-8 border-t border-hairline grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink tabular-nums">
              {profile.metrics.status}
            </p>
            <p className="text-xs text-ink-muted mt-1.5">Computer Science Student</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink tabular-nums">
              {profile.metrics.languagesCount}
            </p>
            <p className="text-xs text-ink-muted mt-1.5">C · Python · Java</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink tabular-nums">
              {profile.metrics.experience}
            </p>
            <p className="text-xs text-ink-muted mt-1.5">Goal: AI Engineer</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink tabular-nums">
              {profile.metrics.city}
            </p>
            <p className="text-xs text-ink-muted mt-1.5">Karnataka, India</p>
          </div>
        </div>
      </section>

      {/* Dossier Index */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 border-t border-hairline">
        <div className="mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
            Explore Dossier
          </h2>
          <p className="text-sm text-ink-secondary mt-1.5">
            Clean, multipage sections ready to view online or print as an A4 document.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            type="button"
            onClick={() => onNavigate('resume')}
            className="text-left group bg-surface border border-hairline rounded-xl p-6 hover:border-accent/40 transition-colors cursor-pointer"
          >
            <FileText className="w-5 h-5 text-accent" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-ink mt-4 group-hover:text-accent transition-colors">
              01. Student Resume
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed mt-2">
              Career objective toward AI engineering, core skills (Python, Java, C), education, and learner profile.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent mt-5">
              <span>Open resume</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('biodata')}
            className="text-left group bg-surface border border-hairline rounded-xl p-6 hover:border-accent/40 transition-colors cursor-pointer"
          >
            <IdCard className="w-5 h-5 text-accent" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-ink mt-4 group-hover:text-accent transition-colors">
              02. Personal Biodata
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed mt-2">
              Personal details, location, education summary, interests, strengths, and signed declaration.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent mt-5">
              <span>Open biodata</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-left group bg-surface border border-hairline rounded-xl p-6 hover:border-accent/40 transition-colors cursor-pointer"
          >
            <Mail className="w-5 h-5 text-accent" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-ink mt-4 group-hover:text-accent transition-colors">
              03. Contact &amp; Links
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed mt-2">
              Direct phone, email, GitHub, LinkedIn, and a validated message form.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent mt-5">
              <span>Open contact</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>

      {/* Current Projects & Learning */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 border-t border-hairline">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              Projects &amp; Learning
            </h2>
            <p className="text-sm text-ink-secondary mt-1.5">
              Early coursework and public repositories as I grow toward AI engineering.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View all</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((proj) => (
            <article
              key={proj.id}
              className="group bg-surface border border-hairline rounded-xl p-6 flex flex-col hover:border-accent/40 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectProject(proj.id)}
                className="text-left flex flex-col h-full cursor-pointer"
              >
                <p className="text-xs text-ink-muted tabular-nums">
                  {proj.category}
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{proj.year}</span>
                </p>
                <h3 className="font-display text-xl font-semibold text-ink mt-2 group-hover:text-accent transition-colors">
                  {proj.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mt-2 flex-1">
                  {proj.summary}
                </p>
                <p className="text-xs text-ink-muted pt-4 mt-4 border-t border-hairline">
                  {proj.stack}
                </p>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
