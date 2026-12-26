import { Pencil, Printer, Upload } from 'lucide-react';
import type { ProfileData } from '../data/profileData';
import { readUploadedFile } from '../lib/fileHelpers';
import { SafeImage } from './SafeImage';

interface BiodataPageProps {
  profile: ProfileData;
  onEdit: (tab: 'identity' | 'resume' | 'biodata') => void;
  onPrint: () => void;
  onUploadPhoto: (dataUrl: string) => void;
}

export function BiodataPage({ profile, onEdit, onPrint, onUploadPhoto }: BiodataPageProps) {
  const { biodata, family, education } = profile;

  const handleQuickPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl } = await readUploadedFile(file, 900);
      onUploadPhoto(dataUrl);
    } catch {
      // Ignore read errors
    }
    e.target.value = '';
  };

  const personalRows = [
    { label: 'Full Name', value: biodata.fullName || profile.name },
    { label: 'Current Role', value: '3rd Year Computer Science Student' },
    { label: 'Career Goal', value: 'AI Engineer' },
    { label: 'Core Skills', value: 'Python, Java, C' },
    { label: 'Nationality', value: biodata.nationality },
    { label: 'Date of Birth', value: biodata.dateOfBirth },
    { label: 'Age', value: biodata.age },
    { label: 'Gender', value: biodata.gender },
    { label: 'Marital Status', value: biodata.maritalStatus },
    { label: 'Blood Group', value: biodata.bloodGroup },
    { label: 'Height', value: biodata.height },
    { label: 'Languages Known', value: biodata.languagesKnown },
    { label: 'Community / Heritage', value: biodata.religionOrCommunity },
    { label: 'Contact Number', value: profile.phone },
    { label: 'Email Address', value: profile.email },
  ];

  // On print, hide rows with no value so printed PDF looks crisp and spotless
  const hasValue = (val: string) => val && val.trim().length > 0;

  return (
    <div className="page-enter max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-12">
      {/* Toolbar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Formal Biodata
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Personal, academic, and address particulars formatted for A4 print.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onEdit('biodata')}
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
            <span>Print Biodata</span>
          </button>
        </div>
      </div>

      {/* Printable Biodata Document */}
      <article className="print-sheet bg-surface border border-hairline rounded-xl p-6 sm:p-10 md:p-12">
        {/* Identity Header */}
        <header className="pb-8 border-b border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs text-ink-muted">Personal Biodata</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight mt-2">
              {biodata.fullName || profile.name}
            </h2>
            <p className="text-base text-accent font-medium mt-1.5">{profile.headline}</p>
            <p className="text-xs text-ink-secondary mt-2 tabular-nums">
              {profile.location}
              <span aria-hidden="true" className="mx-2 text-ink-muted">·</span>
              <span>{profile.email}</span>
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-lg overflow-hidden border border-hairline bg-canvas">
              <SafeImage
                src={profile.portraitUrl}
                alt={`Photograph of ${biodata.fullName || profile.name}`}
                variant="portrait"
                initials="NB"
                fallbackLabel={profile.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <label className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{profile.portraitUrl ? 'Change photo' : 'Upload photo'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleQuickPhoto}
                className="sr-only"
              />
            </label>
          </div>
        </header>

        {/* Personal Particulars */}
        <section className="py-8 border-b border-hairline print-break-avoid">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h3 className="font-display text-lg font-semibold text-ink">
              Personal Details
            </h3>
            <button
              type="button"
              onClick={() => onEdit('biodata')}
              className="no-print text-xs font-medium text-accent hover:text-accent-hover cursor-pointer"
            >
              Fill remaining fields
            </button>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0">
            {personalRows.map((row) => {
              const filled = hasValue(row.value);
              return (
                <div
                  key={row.label}
                  className={`py-2.5 border-b border-hairline/70 flex items-baseline justify-between gap-4 text-sm ${
                    filled ? '' : 'print:hidden'
                  }`}
                >
                  <dt className="text-ink-muted shrink-0">{row.label}</dt>
                  <dd
                    className={`text-right tabular-nums ${
                      filled ? 'text-ink font-medium' : 'text-ink-muted/70 text-xs italic'
                    }`}
                  >
                    {filled ? row.value : 'Add in Edit Details'}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>

        {/* Addresses */}
        <section className="py-8 border-b border-hairline print-break-avoid">
          <h3 className="font-display text-lg font-semibold text-ink mb-4">
            Residential Address
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div>
              <p className="text-xs text-ink-muted font-medium mb-1.5">Current Location</p>
              <p className="text-ink leading-relaxed">{biodata.currentAddress || profile.location}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted font-medium mb-1.5">Permanent Address</p>
              <p className="text-ink leading-relaxed">{biodata.permanentAddress || profile.location}</p>
            </div>
          </div>
        </section>

        {/* Family Background */}
        <section className="py-8 border-b border-hairline print-break-avoid">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h3 className="font-display text-lg font-semibold text-ink">
              Family Background
            </h3>
            {family.length === 0 && (
              <button
                type="button"
                onClick={() => onEdit('biodata')}
                className="no-print text-xs font-medium text-accent hover:text-accent-hover cursor-pointer"
              >
                Add family details
              </button>
            )}
          </div>

          {family.length === 0 ? (
            <p className="text-sm text-ink-muted">
              Optional: add parents or siblings details using Edit Details.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-hairline text-xs text-ink-muted">
                    <th className="py-2.5 pr-4 font-medium">Relation</th>
                    <th className="py-2.5 pr-4 font-medium">Full Name</th>
                    <th className="py-2.5 pr-4 font-medium">Occupation</th>
                    <th className="py-2.5 font-medium">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {family.map((member) => (
                    <tr key={member.id} className="border-b border-hairline/70 last:border-b-0">
                      <td className="py-3 pr-4 text-ink-muted whitespace-nowrap">{member.relation}</td>
                      <td className="py-3 pr-4 font-medium text-ink">{member.name}</td>
                      <td className="py-3 pr-4 text-ink-secondary">{member.occupation}</td>
                      <td className="py-3 text-ink-secondary">{member.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Academic Summary */}
        <section className="py-8 border-b border-hairline print-break-avoid">
          <h3 className="font-display text-lg font-semibold text-ink mb-4">
            Educational Summary
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs text-ink-muted">
                  <th className="py-2.5 pr-4 font-medium">Qualification</th>
                  <th className="py-2.5 pr-4 font-medium">Institution</th>
                  <th className="py-2.5 pr-4 font-medium whitespace-nowrap">Year</th>
                  <th className="py-2.5 text-right font-medium whitespace-nowrap">Result</th>
                </tr>
              </thead>
              <tbody>
                {education.map((edu) => (
                  <tr key={edu.id} className="border-b border-hairline/70 last:border-b-0">
                    <td className="py-3 pr-4 font-medium text-ink">{edu.degree}</td>
                    <td className="py-3 pr-4 text-ink-secondary">{edu.institution || '—'}</td>
                    <td className="py-3 pr-4 text-xs text-ink-muted tabular-nums whitespace-nowrap">
                      {edu.year}
                    </td>
                    <td className="py-3 text-right text-xs font-medium text-ink tabular-nums whitespace-nowrap">
                      {edu.score || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interests & Strengths */}
        <section className="py-8 border-b border-hairline print-break-avoid">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div>
              <h3 className="font-display text-lg font-semibold text-ink mb-2">
                Hobbies &amp; Interests
              </h3>
              <p className="text-ink-secondary leading-relaxed">{biodata.hobbies || '—'}</p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink mb-2">
                Key Strengths
              </h3>
              <p className="text-ink-secondary leading-relaxed">{biodata.strengths || '—'}</p>
            </div>
          </div>
        </section>

        {/* Declaration & Signature */}
        <section className="pt-8 print-break-avoid">
          <h3 className="font-display text-lg font-semibold text-ink mb-2.5">
            Declaration
          </h3>
          <p className="text-sm text-ink-secondary leading-relaxed max-w-[78ch]">
            {biodata.declaration}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-sm">
            <div className="space-y-1 text-ink-secondary">
              <p>
                <span className="text-ink-muted">Place: </span>
                <span className="text-ink font-medium">{biodata.declarationPlace}</span>
              </p>
              <p>
                <span className="text-ink-muted">Date: </span>
                <span className="text-ink font-medium">{biodata.declarationDate}</span>
              </p>
            </div>

            <div className="sm:text-right">
              <p className="font-display italic text-xl text-ink pb-1 border-b border-ink/30 inline-block min-w-[200px]">
                {profile.name}
              </p>
              <p className="text-xs text-ink-muted mt-1.5">Signature</p>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
