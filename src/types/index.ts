export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Computer Vision' | 'Medical AI' | 'NLP & Affective AI' | 'Full Stack';
  description: string;
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  demoUrl?: string;
  hfUrl?: string;
  featured: boolean;
  simulationType: 'retinascan' | 'crashvision' | 'neurosense';
  status: 'Production' | 'Live Demo' | 'Active Research';
}

export interface SkillItem {
  name: string;
  category: 'AI & Deep Learning' | 'Computer Vision' | 'Frontend Engineering' | 'Backend & Data' | 'DevOps & Deployment';
  level: number; // 0 - 100
  experience: string;
  iconName: string;
  tags: string[];
  highlight: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Internship' | 'Project Engagement';
  description: string[];
  skillsApplied: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreType: 'CGPA' | 'Percentage';
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: 'AI/ML' | 'Web' | 'Data Science' | 'Programming';
  highlight?: string;
}

export type ColorTheme = 'cyan' | 'violet' | 'emerald';

