export type PageId = 'home' | 'resume' | 'biodata' | 'projects' | 'contact';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  boardOrUniversity: string;
  year: string;
  score: string;
  location: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Goals' | 'Web';
  levelLabel: string;
  level: number;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  fileDataUrl?: string;
  fileName?: string;
  fileType?: string;
}

export interface FamilyMember {
  id: string;
  relation: string;
  name: string;
  occupation: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web Apps' | 'AI Learning' | 'Programming';
  year: string;
  role: string;
  stack: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  url?: string;
  image?: string;
  featured: boolean;
}

export interface BiodataDetails {
  fullName: string;
  dateOfBirth: string;
  age: string;
  gender: string;
  maritalStatus: string;
  nationality: string;
  bloodGroup: string;
  height: string;
  languagesKnown: string;
  religionOrCommunity: string;
  hobbies: string;
  strengths: string;
  currentAddress: string;
  permanentAddress: string;
  declaration: string;
  declarationPlace: string;
  declarationDate: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  github: string;
  linkedin: string;
  portraitUrl: string;
  objective: string;
  shortBio: string;
  availability: string;
  metrics: {
    status: string;
    languagesCount: string;
    experience: string;
    city: string;
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  certifications: CertificationItem[];
  biodata: BiodataDetails;
  family: FamilyMember[];
  projects: ProjectItem[];
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export const STORAGE_KEY = 'dossier_profile_nayana_v8';
export const MESSAGES_KEY = 'dossier_messages_nayana_v2';

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Nayana B U',
  headline: '3rd Year Computer Science Student · Aspiring AI Engineer',
  location: 'Shimogga, Karnataka, India',
  email: 'nayanabumesh22@gmail.com',
  phone: '9972918462',
  website: '',
  github: 'https://github.com/Nayana-bu',
  linkedin: 'https://www.linkedin.com/in/nayana-b-u',
  portraitUrl: '/assets/aistudio/bu22_f53f2601.png',
  shortBio:
    'I am a 3rd-year Computer Science student and dedicated learner building my foundation in Python, Java, and C with the goal of becoming an AI Engineer.',
  objective:
    'As a 3rd-year Computer Science student with a strong curiosity for intelligent systems, my goal is to build practical skills in Python, Java, C, and foundational AI/ML concepts, gain hands-on project experience, and grow into a skilled AI Engineer.',
  availability: 'Currently focused on learning, coursework, and beginner-friendly AI & software opportunities.',
  metrics: {
    status: '3rd Year',
    languagesCount: '3 Languages',
    experience: 'Fresher',
    city: 'Shimogga',
  },
  experience: [],
  education: [
    {
      id: 'edu-1',
      degree: 'Computer Science (3rd Year)',
      institution: 'PES Institute of Technology and Management, Shimogga',
      boardOrUniversity: '',
      year: 'Ongoing (3rd Year)',
      score: '—',
      location: 'Shimogga, Karnataka',
    },
  ],
  skills: [
    {
      id: 'sk-1',
      name: 'Python',
      category: 'Programming',
      levelLabel: 'Learner',
      level: 70,
    },
    {
      id: 'sk-2',
      name: 'Java',
      category: 'Programming',
      levelLabel: 'Learner',
      level: 65,
    },
    {
      id: 'sk-3',
      name: 'C',
      category: 'Programming',
      levelLabel: 'Learner',
      level: 65,
    },
    {
      id: 'sk-4',
      name: 'AI & Machine Learning (Roadmap)',
      category: 'Goals',
      levelLabel: 'Aspiring',
      level: 30,
    },
    {
      id: 'sk-5',
      name: 'HTML, CSS, jQuery & JavaScript',
      category: 'Web',
      levelLabel: 'Exploring',
      level: 50,
    },
  ],
  certifications: [
    {
      id: 'cert-nptel-c',
      title: 'Problem Solving Through Programming In C',
      issuer: 'NPTEL · IIT Kharagpur',
      year: 'Jan–Apr 2026',
      credentialId: 'NPTEL26CS53S165500113',
      fileDataUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_7.20.48_PM_6b0c3038.jpeg',
      fileName: 'NPTEL - Problem Solving Through Programming In C.jpeg',
      fileType: 'image/jpeg',
    },
    {
      id: 'cert-infosys-dsa',
      title: 'Data Structures and Algorithms using Java',
      issuer: 'Infosys Springboard',
      year: 'Dec 2025',
      credentialId: '',
      fileDataUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_7.19.33_PM_3512291c.jpeg',
      fileName: 'Infosys Springboard - DSA using Java.jpeg',
      fileType: 'image/jpeg',
    },
    {
      id: 'cert-infosys-java',
      title: 'Programming using Java - Special Batches',
      issuer: 'Infosys Springboard',
      year: 'Dec 2025',
      credentialId: '',
      fileDataUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_7.19.32_PM_2f6b2f92.jpeg',
      fileName: 'Infosys Springboard - Programming using Java.jpeg',
      fileType: 'image/jpeg',
    },
    {
      id: 'cert-hackerrank-python',
      title: 'Python (Basic)',
      issuer: 'HackerRank',
      year: 'Jun 2025',
      credentialId: 'FD003CE6CA68',
      fileDataUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_7.19.31_PM__1__95f939ec.jpeg',
      fileName: 'HackerRank - Python (Basic).jpeg',
      fileType: 'image/jpeg',
    },
    {
      id: 'cert-excelr-iot',
      title: 'Internet of Things (IoT) — 30 Hours Live Training',
      issuer: 'ExcelR',
      year: 'Mar–Apr 2025',
      credentialId: '113339/EXCELR/EDL/25042025',
      fileDataUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_7.19.31_PM_845e4a2f.jpeg',
      fileName: 'ExcelR - Internet of Things (IoT).jpeg',
      fileType: 'image/jpeg',
    },
  ],
  biodata: {
    fullName: 'Nayana B U',
    dateOfBirth: '22 February 2006',
    age: '22 Years',
    gender: 'Female',
    maritalStatus: 'Unmarried',
    nationality: 'Indian',
    bloodGroup: '—',
    height: '5.1 ft',
    languagesKnown: 'Kannada, English, Hindi',
    religionOrCommunity: 'Karnataka',
    hobbies: 'Learning AI technologies, coding practice',
    strengths: 'Curious learner, consistent effort, eager to grow',
    currentAddress: 'Shimogga, Karnataka, India',
    permanentAddress: 'Shimogga, Karnataka, India',
    declaration:
      'I hereby declare that the information provided in this biodata is true and correct to the best of my knowledge and belief.',
    declarationPlace: 'Shimogga, Karnataka',
    declarationDate: 'December 2026',
  },
  family: [],
  projects: [
    {
      id: 'proj-truthlens',
      title: 'TruthLens',
      category: 'AI Learning',
      year: 'Academic Project',
      role: 'Developer',
      stack: 'Update stack in project details',
      summary:
        'A student project focused on analyzing and verifying information clarity and authenticity.',
      problem:
        'Add the specific problem statement or motivation for TruthLens.',
      solution:
        'Add the approach, tools, and key features you built for TruthLens.',
      impact: 'Academic project showcasing interest in intelligent verification and AI engineering.',
      featured: true,
    },
    {
      id: 'proj-crime-record',
      title: 'Crime Record Management',
      category: 'Web Apps',
      year: 'Academic Project',
      role: 'Developer',
      stack: 'Update stack in project details',
      summary:
        'A structured record management system designed to organize, store, and look up crime and case records efficiently.',
      problem:
        'Manual record keeping makes organizing and retrieving case records slow and error-prone.',
      solution:
        'Add the specific database, language, and modules you implemented for Crime Record Management.',
      impact: 'Academic project demonstrating core software design and data management fundamentals.',
      featured: true,
    },
    {
      id: 'proj-github',
      title: 'GitHub Learning Portfolio',
      category: 'Programming',
      year: 'Ongoing',
      role: 'Learner',
      stack: 'Python · Java · C',
      summary:
        'Browse my coding repositories, practice programs, and future AI engineering projects directly on GitHub.',
      problem:
        'Tracking steady progress across Python, Java, and C as a 3rd-year Computer Science student.',
      solution:
        'Publishing code and coursework milestones publicly at github.com/Nayana-bu.',
      impact: 'Public record of continuous learning toward AI engineering.',
      url: 'https://github.com/Nayana-bu',
      featured: false,
    },
  ],
};

export function loadProfile(): ProfileData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      portraitUrl: DEFAULT_PROFILE.portraitUrl,
      metrics: {
        ...DEFAULT_PROFILE.metrics,
        ...(parsed.metrics ?? {}),
      },
      biodata: {
        ...DEFAULT_PROFILE.biodata,
        ...(parsed.biodata ?? {}),
      },
      experience: Array.isArray(parsed.experience) ? parsed.experience : DEFAULT_PROFILE.experience,
      education: Array.isArray(parsed.education) ? parsed.education : DEFAULT_PROFILE.education,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PROFILE.skills,
      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : DEFAULT_PROFILE.certifications,
      family: Array.isArray(parsed.family) ? parsed.family : DEFAULT_PROFILE.family,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PROFILE.projects,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: ProfileData): void {
  try {
    const lockedProfile: ProfileData = {
      ...profile,
      portraitUrl: DEFAULT_PROFILE.portraitUrl,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lockedProfile));
  } catch {
    // Storage quota or privacy mode fallback
  }
}

export function loadMessages(): ContactSubmission[] {
  try {
    const raw = window.localStorage.getItem(MESSAGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMessages(messages: ContactSubmission[]): void {
  try {
    window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
  } catch {
    // Ignore storage errors
  }
}
