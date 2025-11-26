export interface Project {
  title: string;
  description: string;
  link: string;
  tags?: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export enum ViewState {
  HOME = 'home',
  SKILLS = 'skills',
  PROJECTS = 'projects',
  TOOLS_LAB = 'tools-lab',
  CONTACT = 'contact'
}

export interface ToolSection {
  title: string;
  icon: string;
  description: string;
  skills: string[];
  tools: string[];
  links?: { label: string; url: string }[];
}