import { Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CertificationItem, ProfileData } from '../data/profileData';
import { readUploadedFile } from '../lib/fileHelpers';
import { SafeImage } from './SafeImage';

export type EditDrawerTab = 'identity' | 'resume' | 'biodata' | 'certifications';

interface EditProfileDrawerProps {
  open: boolean;
  initialTab: EditDrawerTab;
  profile: ProfileData;
  onClose: () => void;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

export function EditProfileDrawer({
  open,
  initialTab,
  profile,
  onClose,
  onSave,
  onReset,
}: EditProfileDrawerProps) {
  const [tab, setTab] = useState<EditDrawerTab>(initialTab);
  const [draft, setDraft] = useState<ProfileData>(profile);

  // New certificate form state
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certYear, setCertYear] = useState(String(new Date().getFullYear()));
  const [certId, setCertId] = useState('');
  const [certFile, setCertFile] = useState<{
    dataUrl: string;
    fileName: string;
    fileType: string;
  } | null>(null);
  const [certError, setCertError] = useState('');

  useEffect(() => {
    setTab(initialTab);
    setDraft(profile);
    setCertError('');
  }, [open, initialTab, profile]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl } = await readUploadedFile(file, 900);
      setDraft((prev) => ({ ...prev, portraitUrl: dataUrl }));
    } catch {
      // Ignore read errors
    }
    e.target.value = '';
  };

  const handleCertFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const uploaded = await readUploadedFile(file, 1200);
      setCertFile(uploaded);
      setCertError('');
    } catch {
      setCertError('Could not read the selected file.');
    }
    e.target.value = '';
  };

  const handleAddCertificate = () => {
    if (!certTitle.trim()) {
      setCertError('Please enter the certificate title.');
      return;
    }
    const newCert: CertificationItem = {
      id: `cert-${Date.now()}`,
      title: certTitle.trim(),
      issuer: certIssuer.trim() || 'Online / Academic',
      year: certYear.trim() || String(new Date().getFullYear()),
      credentialId: certId.trim(),
      ...(certFile
        ? {
            fileDataUrl: certFile.dataUrl,
            fileName: certFile.fileName,
            fileType: certFile.fileType,
          }
        : {}),
    };

    const nextDraft: ProfileData = {
      ...draft,
      certifications: [newCert, ...draft.certifications],
    };
    setDraft(nextDraft);
    onSave(nextDraft);

    setCertTitle('');
    setCertIssuer('');
    setCertId('');
    setCertFile(null);
    setCertError('');
  };

  const handleRemoveCertificate = (id: string) => {
    const nextDraft: ProfileData = {
      ...draft,
      certifications: draft.certifications.filter((c) => c.id !== id),
    };
    setDraft(nextDraft);
    onSave(nextDraft);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  const updateBiodata = (key: keyof ProfileData['biodata'], value: string) => {
    setDraft((prev) => ({
      ...prev,
      biodata: {
        ...prev.biodata,
        [key]: value,
      },
    }));
  };

  const updateEducation = (
    index: number,
    field: 'degree' | 'institution' | 'boardOrUniversity' | 'year' | 'score',
    value: string
  ) => {
    const next = [...draft.education];
    next[index] = { ...next[index], [field]: value };
    setDraft({ ...draft, education: next });
  };

  const inputClass =
    'w-full px-3 py-2 text-sm bg-canvas border border-hairline rounded-md text-ink focus:bg-surface focus:border-accent transition-colors';
  const labelClass = 'block text-xs font-medium text-ink-secondary mb-1';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-drawer-title"
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-surface h-full flex flex-col border-l border-hairline shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 id="edit-drawer-title" className="font-display text-xl font-semibold text-ink">
              Edit Resume &amp; Biodata
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Changes and uploads save locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-ink-secondary hover:text-ink hover:bg-canvas transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="px-6 py-3 border-b border-hairline bg-canvas/60 flex flex-wrap items-center gap-1 shrink-0">
          {(
            [
              { id: 'identity', label: 'Photo & Info' },
              { id: 'resume', label: 'Resume' },
              { id: 'certifications', label: 'Certifications' },
              { id: 'biodata', label: 'Biodata' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'bg-surface text-ink border border-hairline'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Scrollable Fields */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {tab === 'identity' && (
            <>
              <div className="flex items-center gap-4 pb-4 border-b border-hairline">
                <div className="w-16 h-20 rounded-md overflow-hidden border border-hairline bg-canvas shrink-0">
                  <SafeImage
                    src={draft.portraitUrl}
                    alt="Current portrait"
                    variant="portrait"
                    initials="NB"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col items-start gap-2">
                  <label className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-ink bg-canvas border border-hairline rounded-md hover:border-ink/30 cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>{draft.portraitUrl ? 'Change Photo' : 'Upload Your Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>
                  {draft.portraitUrl && (
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, portraitUrl: '' })}
                      className="text-[11px] text-ink-muted hover:text-ink cursor-pointer"
                    >
                      Remove photo
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Display Name</label>
                  <input
                    className={inputClass}
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    className={inputClass}
                    value={draft.location}
                    onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Headline</label>
                <input
                  className={inputClass}
                  value={draft.headline}
                  onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    type="email"
                    className={inputClass}
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>Phone</label>
                  <input
                    className={inputClass}
                    value={draft.phone}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>GitHub URL</label>
                  <input
                    className={inputClass}
                    value={draft.github}
                    onChange={(e) => setDraft({ ...draft, github: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>LinkedIn URL</label>
                  <input
                    className={inputClass}
                    value={draft.linkedin}
                    onChange={(e) => setDraft({ ...draft, linkedin: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Short Introduction (Home)</label>
                <textarea
                  rows={3}
                  className={inputClass}
                  value={draft.shortBio}
                  onChange={(e) => setDraft({ ...draft, shortBio: e.target.value })}
                />
              </div>
            </>
          )}

          {tab === 'resume' && (
            <>
              <div>
                <label className={labelClass}>Career Objective</label>
                <textarea
                  rows={4}
                  className={inputClass}
                  value={draft.objective}
                  onChange={(e) => setDraft({ ...draft, objective: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Current Year / Status</label>
                  <input
                    className={inputClass}
                    value={draft.metrics.status}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        metrics: { ...draft.metrics, status: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Experience Label</label>
                  <input
                    className={inputClass}
                    value={draft.metrics.experience}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        metrics: { ...draft.metrics, experience: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-hairline">
                <h3 className="text-xs font-semibold text-ink mb-3">
                  Education Details
                </h3>
                {draft.education.map((edu, idx) => (
                  <div key={edu.id} className="space-y-3 pb-4">
                    <div>
                      <label className={labelClass}>Degree / Program</label>
                      <input
                        className={inputClass}
                        value={edu.degree}
                        onChange={(e) => updateEducation(idx, 'degree', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>College / Institution Name</label>
                      <input
                        className={inputClass}
                        placeholder="Enter your college name"
                        value={edu.institution}
                        onChange={(e) => updateEducation(idx, 'institution', e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelClass}>University / Board</label>
                        <input
                          className={inputClass}
                          placeholder="e.g. VTU"
                          value={edu.boardOrUniversity}
                          onChange={(e) =>
                            updateEducation(idx, 'boardOrUniversity', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Year</label>
                        <input
                          className={inputClass}
                          value={edu.year}
                          onChange={(e) => updateEducation(idx, 'year', e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>CGPA / Percentage</label>
                      <input
                        className={inputClass}
                        placeholder="e.g. 8.5 CGPA"
                        value={edu.score}
                        onChange={(e) => updateEducation(idx, 'score', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'certifications' && (
            <>
              <div className="p-4 rounded-lg border border-hairline bg-canvas/60 space-y-4">
                <h3 className="text-xs font-semibold text-ink">
                  Add New Certificate
                </h3>

                <div>
                  <label className={labelClass}>Certificate Title</label>
                  <input
                    className={inputClass}
                    placeholder="e.g. Python Programming Fundamentals"
                    value={certTitle}
                    onChange={(e) => {
                      setCertTitle(e.target.value);
                      if (certError) setCertError('');
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Issuer / Platform</label>
                    <input
                      className={inputClass}
                      placeholder="e.g. Coursera, NPTEL, Infosys"
                      value={certIssuer}
                      onChange={(e) => setCertIssuer(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Year</label>
                    <input
                      className={inputClass}
                      placeholder="2026"
                      value={certYear}
                      onChange={(e) => setCertYear(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Credential ID (optional)</label>
                  <input
                    className={inputClass}
                    placeholder="e.g. CERT-12345"
                    value={certId}
                    onChange={(e) => setCertId(e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelClass}>Upload Certificate File (Image or PDF)</label>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-ink bg-surface border border-hairline rounded-md hover:border-ink/30 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>{certFile ? 'Replace File' : 'Choose Image / PDF'}</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={handleCertFileUpload}
                        className="sr-only"
                      />
                    </label>
                    {certFile && (
                      <span className="text-xs text-ink-secondary truncate max-w-[200px]">
                        {certFile.fileName}
                      </span>
                    )}
                  </div>
                </div>

                {certError && (
                  <p className="text-xs text-red-600">{certError}</p>
                )}

                <button
                  type="button"
                  onClick={handleAddCertificate}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Certificate</span>
                </button>
              </div>

              <div className="pt-2">
                <h3 className="text-xs font-semibold text-ink mb-3">
                  Uploaded Certificates ({draft.certifications.length})
                </h3>

                {draft.certifications.length === 0 ? (
                  <p className="text-xs text-ink-muted py-4">
                    No certificates added yet. Use the form above to upload your first certificate.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {draft.certifications.map((cert) => (
                      <div
                        key={cert.id}
                        className="p-3.5 rounded-lg border border-hairline bg-surface flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink truncate">{cert.title}</p>
                          <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
                            {cert.issuer} · {cert.year}
                            {cert.fileName ? ` · ${cert.fileName}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveCertificate(cert.id)}
                          aria-label={`Remove certificate ${cert.title}`}
                          className="p-1.5 text-ink-muted hover:text-ink rounded-md hover:bg-canvas transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {tab === 'biodata' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    className={inputClass}
                    value={draft.biodata.fullName}
                    onChange={(e) => updateBiodata('fullName', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Date of Birth</label>
                  <input
                    className={inputClass}
                    placeholder="DD Month YYYY"
                    value={draft.biodata.dateOfBirth}
                    onChange={(e) => updateBiodata('dateOfBirth', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Age</label>
                  <input
                    className={inputClass}
                    value={draft.biodata.age}
                    onChange={(e) => updateBiodata('age', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Gender</label>
                  <input
                    className={inputClass}
                    value={draft.biodata.gender}
                    onChange={(e) => updateBiodata('gender', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Marital Status</label>
                  <input
                    className={inputClass}
                    value={draft.biodata.maritalStatus}
                    onChange={(e) => updateBiodata('maritalStatus', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Blood Group</label>
                  <input
                    className={inputClass}
                    value={draft.biodata.bloodGroup}
                    onChange={(e) => updateBiodata('bloodGroup', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Height</label>
                  <input
                    className={inputClass}
                    value={draft.biodata.height}
                    onChange={(e) => updateBiodata('height', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Languages Known</label>
                  <input
                    className={inputClass}
                    placeholder="e.g. Kannada, English, Hindi"
                    value={draft.biodata.languagesKnown}
                    onChange={(e) => updateBiodata('languagesKnown', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Current Address</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={draft.biodata.currentAddress}
                  onChange={(e) => updateBiodata('currentAddress', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Permanent Address</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={draft.biodata.permanentAddress}
                  onChange={(e) => updateBiodata('permanentAddress', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Hobbies &amp; Interests</label>
                <input
                  className={inputClass}
                  value={draft.biodata.hobbies}
                  onChange={(e) => updateBiodata('hobbies', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Key Strengths</label>
                <input
                  className={inputClass}
                  value={draft.biodata.strengths}
                  onChange={(e) => updateBiodata('strengths', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Declaration Statement</label>
                <textarea
                  rows={3}
                  className={inputClass}
                  value={draft.biodata.declaration}
                  onChange={(e) => updateBiodata('declaration', e.target.value)}
                />
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-hairline bg-canvas/50 flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Default</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-ink-secondary hover:text-ink transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
