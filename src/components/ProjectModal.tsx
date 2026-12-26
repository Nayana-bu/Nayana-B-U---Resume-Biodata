import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/profileData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-surface border border-hairline rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-hairline">
          <div>
            <p className="text-xs text-ink-muted tabular-nums">
              {project.category}
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{project.year}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{project.role}</span>
            </p>
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-1"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-secondary hover:text-ink hover:bg-canvas transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {project.image && (
          <div className="aspect-[16/9] w-full overflow-hidden bg-canvas border-b border-hairline">
            <SafeImage
              src={project.image}
              alt={project.title}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 space-y-6 text-sm">
          <p className="text-ink-secondary leading-relaxed text-base">{project.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-hairline">
            <div>
              <h3 className="text-xs font-medium text-ink-muted mb-1.5">Problem</h3>
              <p className="text-ink leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h3 className="text-xs font-medium text-ink-muted mb-1.5">Approach</h3>
              <p className="text-ink leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-hairline">
            <h3 className="text-xs font-medium text-ink-muted mb-1.5">Measured Outcome</h3>
            <p className="text-ink font-medium leading-relaxed">{project.impact}</p>
          </div>

          <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-ink-muted">{project.stack}</p>
            <div className="flex items-center gap-3 self-start sm:self-auto">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-medium text-ink bg-surface border border-hairline rounded-md hover:border-ink/30 transition-colors whitespace-nowrap shrink-0"
                >
                  Open GitHub
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
