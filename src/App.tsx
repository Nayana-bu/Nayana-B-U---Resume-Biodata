import { useEffect, useState } from 'react';
import { BiodataPage } from './components/BiodataPage';
import { ContactPage } from './components/ContactPage';
import { EditProfileDrawer } from './components/EditProfileDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsPage } from './components/ProjectsPage';
import { ResumePage } from './components/ResumePage';
import {
  DEFAULT_PROFILE,
  loadProfile,
  saveProfile,
  type PageId,
  type ProfileData,
} from './data/profileData';
import { scrollPageToTop } from './lib/jqueryHelpers';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Overview',
  resume: 'Resume',
  biodata: 'Biodata',
  projects: 'Projects',
  contact: 'Contact',
};

function parseHashRoute(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'resume' || hash === 'biodata' || hash === 'projects' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashRoute());
  const [profile, setProfile] = useState<ProfileData>(() => loadProfile());
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editTab, setEditTab] = useState<'identity' | 'resume' | 'biodata' | 'certifications'>('identity');

  // Sync URL hash back/forward history
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashRoute());
      scrollPageToTop();
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update browser document title per page
  useEffect(() => {
    document.title = `${profile.name} — ${PAGE_TITLES[activePage]}`;
  }, [activePage, profile.name]);

  const navigate = (page: PageId) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      scrollPageToTop();
    }
    setActivePage(page);
  };

  const handlePrint = () => {
    // Print the active Resume or Biodata dossier cleanly; if on another page, navigate to Resume first.
    if (activePage !== 'resume' && activePage !== 'biodata') {
      navigate('resume');
      window.setTimeout(() => window.print(), 280);
    } else {
      window.print();
    }
  };

  const handleSaveProfile = (updated: ProfileData) => {
    const lockedProfile: ProfileData = {
      ...updated,
      portraitUrl: DEFAULT_PROFILE.portraitUrl,
    };
    setProfile(lockedProfile);
    saveProfile(lockedProfile);
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    saveProfile(DEFAULT_PROFILE);
  };

  const openEditor = (tab: 'identity' | 'resume' | 'biodata' | 'certifications') => {
    setEditTab(tab);
    setEditOpen(true);
  };

  const selectedProject =
    selectedProjectId !== null
      ? profile.projects.find((p) => p.id === selectedProjectId) ?? null
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header
        name={profile.name}
        activePage={activePage}
        onNavigate={navigate}
        onPrint={handlePrint}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            profile={profile}
            onNavigate={navigate}
            onSelectProject={setSelectedProjectId}
            onEditIdentity={() => openEditor('identity')}
          />
        )}
        {activePage === 'resume' && (
          <ResumePage profile={profile} onEdit={openEditor} onPrint={handlePrint} />
        )}
        {activePage === 'biodata' && (
          <BiodataPage
            profile={profile}
            onEdit={openEditor}
            onPrint={handlePrint}
          />
        )}
        {activePage === 'projects' && (
          <ProjectsPage
            projects={profile.projects}
            onSelectProject={setSelectedProjectId}
          />
        )}
        {activePage === 'contact' && <ContactPage profile={profile} />}
      </main>

      <Footer profile={profile} onNavigate={navigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />

      <EditProfileDrawer
        open={editOpen}
        initialTab={editTab}
        profile={profile}
        onClose={() => setEditOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}
