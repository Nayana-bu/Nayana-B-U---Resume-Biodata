import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { ProjectItem } from '../data/profileData';

interface ProjectsPageProps {
  projects: ProjectItem[];
  onSelectProject: (projectId: string) => void;
}

type ProjectFilter = 'All' | ProjectItem['category'];

const FILTER_OPTIONS: ProjectFilter[] = ['All', 'Web Apps', 'Programming', 'AI Learning'];

export function ProjectsPage({ projects, onSelectProject }: ProjectsPageProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="page-enter max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Projects &amp; Learning
          </h1>
          <p className="text-sm text-ink-secondary mt-1.5 max-w-[54ch]">
            Tracking my coursework, practice programs in Python, Java, and C, and future AI engineering projects.
          </p>
        </div>

        {/* Interactive Category Segmented Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface border border-hairline rounded-lg self-start"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt;
            return (
              <button
                key={opt}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(opt)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-accent text-white'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group bg-surface border border-hairline rounded-xl overflow-hidden flex flex-col hover:border-accent/40 transition-colors"
          >
            <div className="bg-[#111827] text-white p-8 flex flex-col justify-between min-h-[170px] border-b border-hairline">
              <p className="text-xs text-slate-300 tabular-nums">
                {project.category} · {project.year}
              </p>
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-tight mt-4">
                {project.title}
              </p>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <p className="text-sm text-ink-secondary leading-relaxed flex-1">
                {project.summary}
              </p>

              <div className="pt-4 mt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-ink-muted">{project.stack}</p>
                <div className="flex items-center gap-3">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover transition-colors"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent transition-colors cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-16 px-6 text-center text-sm text-ink-muted border border-hairline rounded-xl bg-surface">
          No projects added under {filter} yet. As you build {filter.toLowerCase()} repositories, share them anytime to add them here.
        </div>
      )}
    </div>
  );
}
