export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'Web & UI/UX' | 'AI & Vision' | 'Interactive & Games' | 'Data & ML';
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Internship' | 'Experience';
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
}
