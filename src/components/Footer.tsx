import type { PageId, ProfileData } from '../data/profileData';

interface FooterProps {
  profile: ProfileData;
  onNavigate: (page: PageId) => void;
}

export function Footer({ profile, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-hairline bg-canvas mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-medium text-ink">{profile.name}</p>
          <p className="text-xs text-ink-muted mt-1">
            {profile.location}
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{year}</span>
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-secondary">
          {(['home', 'resume', 'biodata', 'projects', 'contact'] as PageId[]).map((id) => (
            <a
              key={id}
              href={`#/${id === 'home' ? '' : id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(id);
              }}
              className="capitalize hover:text-ink transition-colors whitespace-nowrap"
            >
              {id}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
