import { IconType } from "react-icons";

export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: IconType;
}

export interface HeroData {
  name: string;
  title: string;
  intro: string;
  resumeUrl: string;
  resumeOpenInNewTab?: boolean;
  resumeDownloadFileName?: string;
  contactAnchor: string;
}

export interface AboutData {
  summary: string;
  yearsOfExperience: string;
  strengths: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  achievements: string[];
}

export interface ProjectItem {
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl: string;
  imageLabel: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  duration: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}

export interface TrainingItem {
  name: string;
  provider: string;
  year: string;
}

export interface ContactData {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface PortfolioData {
  navItems: NavItem[];
  socialLinks: SocialLink[];
  hero: HeroData;
  about: AboutData;
  skillCategories: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  trainingPrograms: TrainingItem[];
  contact: ContactData;
}
