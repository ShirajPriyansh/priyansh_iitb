import { Experience, Project, SkillCategory, ToolSection } from './types';
import { 
  Code, 
  Database, 
  Layout, 
  Users, 
  Map, 
  PenTool, 
  MessageSquare, 
  Video, 
  BookOpen, 
  Globe, 
  BarChart 
} from 'lucide-react';

export const EXPERIENCES: Experience[] = [
  {
    role: "Salesforce Developer",
    company: "CloudAtBay",
    period: "Feb 2023 - Mar 2024",
    description: [
      "Performed Salesforce administration tasks, including user management, security settings, reports, and dashboards.",
      "Developed and maintained custom applications, automation processes, and integrations.",
      "Worked on service cloud tasks and solved daily tickets.",
      "Gained experience with Copado and Jira."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "BarifloLabs",
    period: "Jul 2022 - Feb 2023",
    description: [
      "Created and successfully hosted a company website.",
      "Managed a three-member team as a Lead Developer.",
      "Created a partner company website using React Js.",
      "Hosted projects on Azure and performed CRUD operations with Cosmos DB."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "UpGrad Hackathon",
    description: "Morning_Owls is a full-stack MVP micro-learning web app for vocational and upskilling learners, built with Next.js, Firebase, and Tailwind CSS, featuring a GenAI-powered recommendation engine.",
    link: "https://morning-owls-up-grad.vercel.app/"
  },
  {
    title: "Bariflo Labs Website",
    description: "A company website created during my time as a Full Stack Developer.",
    link: "https://bariflolabs.netlify.app/"
  },
  {
    title: "Vertox Labs Website",
    description: "A partner company website developed using React.js technology.",
    link: "https://vertoxlabs.netlify.app/"
  },
  {
    title: "Robo App",
    description: "Small App with dynamic search feature, built using ReactJs.",
    link: "https://shirajpriyansh.github.io/robo1/"
  },
  {
    title: "My Profile Website",
    description: "A personal portfolio website project built to showcase my skills.",
    link: "https://shirajpriyansh.netlify.app/"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Technical Skills",
    items: ["Salesforce Administration", "Apex, Triggers, LWC", "JAVA, SOQL", "HTML, CSS, JavaScript, Bootstrap", "React Js, Node Js, MongoDB", "Express Js"]
  },
  {
    category: "Data Analytics & Viz",
    items: ["Tableau", "Google Colab", "Orange", "MS Excel"]
  },
  {
    category: "Design Tools",
    items: ["Figma", "Canva", "Veo3", "Miro"]
  },
  {
    category: "Soft Skills",
    items: ["Adaptability", "Creativity", "Positive Attitude", "Leadership", "Problem Solving"]
  }
];

export const TOOLS_SECTIONS: ToolSection[] = [
  {
    title: "Concept Mapping & Mind Mapping",
    icon: "Map",
    description: "I leveraged multiple platforms to transform complex topics into clear, visual knowledge structures, enhancing my visual thinking and knowledge representation skills.",
    skills: ["Visual Thinking", "Knowledge Representation"],
    tools: ["Miro", "FigJam", "Draw.io", "NotebookLM"],
    links: [
      { label: "View Mind Map File", url: "https://drive.google.com/file/d/18Suj_Nqmlf2GKSfuFo5pdvpaD7BPUmyh/view?usp=sharing" }
    ]
  },
  {
    title: "Prototype Design",
    icon: "PenTool",
    description: "Figma and StichWithGoogle served as the core platform for translating conceptual ideas into functional, visual prototypes, giving me a strong foundation in UI/UX principles.",
    skills: ["Wireframing", "Layout Design", "Interactive Flows", "User-centered Interface Design"],
    tools: ["Figma", "StichWithGoogle"],
    links: [
      { label: "Project on StitchWithGoogle", url: "https://stitch.withgoogle.com/projects/9183785058476974107" },
      { label: "Project on Figma", url: "https://www.figma.com/make/O4HsKVIWPvP5MffMoRXvLq/Learning-Analytics-Dashboard-Prototype?node-id=0-1&t=NpZEi7F0M0dtY8si-1" }
    ]
  },
  {
    title: "Prompt Engineering",
    icon: "MessageSquare",
    description: "I practiced structured prompt writing to maximize the utility and accuracy of responses from AI tools, significantly improving my overall workflow.",
    skills: ["Structured Prompting", "Analysis & Ideation", "AI Content Creation"],
    tools: ["ChatGPT", "Gemini"]
  },
  {
    title: "Video Creation & Editing",
    icon: "Video",
    description: "Working with various free and professional video editing tools gave me the confidence to produce high-quality educational and demonstration videos.",
    skills: ["Video Editing", "Effects & Transitions", "Audio Enhancement"],
    tools: ["CapCut", "DaVinci Resolve", "Canva", "OpenShot"]
  },
  {
    title: "Literature Review",
    icon: "BookOpen",
    description: "The combination of these tools streamlined my research process, enabling faster, more organized, and deeper literature reviews.",
    skills: ["Academic Search", "Citation Management", "AI Summarization"],
    tools: ["Google Scholar", "Zotero", "Perplexity"]
  },
  {
    title: "Portfolio Development",
    icon: "Globe",
    description: "This culminating activity integrated AI tools and modern website builders to develop and refine my online portfolio.",
    skills: ["Web Layout", "Content Optimization", "Modern Hosting"],
    tools: ["Gemini/ChatGPT", "Framer", "Lovable", "Firebase Studio"]
  },
  {
    title: "Visualization & Data Analysis",
    icon: "BarChart",
    description: "I utilized a range of tools to analyze data, create interactive dashboards, and generate custom statistical plots, strengthening my ability to interpret complex datasets.",
    skills: ["Interactive Dashboards", "Statistical Plotting", "Data Mining", "Pattern Interpretation"],
    tools: ["Tableau", "Orange", "Google Colab (Python)", "MS Excel"],
    links: [
      { label: "Tableau Dashboard 1", url: "https://public.tableau.com/views/LA_Tableau_Assignment2/Dashboard2?:language=en-US" },
      { label: "ML Model (Orange)", url: "https://public.tableau.com/views/LA_Tableau_Assignment2/Dashboard2?:language=en-US" }
    ]
  }
];

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/shiraj-priyansh/",
  github: "https://github.com/ShirajPriyansh"
};
