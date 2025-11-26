import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, FolderGit2 } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 animate-fade-in text-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-black mb-4 sm:mb-6">
            My <span className="text-brand">Projects</span>
          </h1>
          <p className="text-base sm:text-xl text-black/70 max-w-2xl mx-auto px-2">
             Showcasing my work in web development, educational technology, and software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project, index) => (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              key={index}
              className="group bg-white rounded-xl shadow-md hover:shadow-2xl border border-brand-light/20 overflow-hidden transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1"
            >
              <div className="h-3 bg-gradient-to-r from-brand-light to-brand"></div>
              <div className="p-6 sm:p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-brand-light/20 rounded-lg text-brand">
                    <FolderGit2 size={24} />
                  </div>
                  <ExternalLink size={20} className="text-black/40 group-hover:text-brand transition-colors" />
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 group-hover:text-brand transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-black/70 leading-relaxed flex-grow">
                  {project.description}
                </p>
              </div>
              <div className="bg-paper/50 px-6 sm:px-8 py-4 border-t border-brand-light/10">
                <span className="text-sm font-semibold text-brand group-hover:underline flex items-center">
                  View Project <ExternalLink size={14} className="ml-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;