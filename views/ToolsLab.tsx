import React from 'react';
import { ViewState } from '../types';
import { TOOLS_SECTIONS } from '../constants';
import * as Icons from 'lucide-react';
import { ArrowLeft, ExternalLink } from 'lucide-react';

interface ToolsLabProps {
  setView: (view: ViewState) => void;
}

const ToolsLab: React.FC<ToolsLabProps> = ({ setView }) => {
  // Helper to dynamically get icon component
  const getIcon = (iconName: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent size={24} className="text-brand sm:w-7 sm:h-7" /> : null;
  };

  return (
    <div className="min-h-screen bg-paper pt-24 pb-12 px-4 sm:px-6 lg:px-8 animate-fade-in text-black">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <button 
            onClick={() => setView(ViewState.HOME)}
            className="flex items-center text-brand font-medium hover:text-brand-dark hover:underline mb-6 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" /> Back to Home
          </button>
          
          <h1 className="text-3xl sm:text-5xl font-extrabold text-black mb-6 flex items-center flex-wrap gap-2">
            <span className="bg-brand-light/20 p-2 sm:p-3 rounded-xl mr-2">
              <Icons.Wrench className="text-brand h-6 w-6 sm:h-10 sm:w-10" />
            </span>
            Tools Lab Reflection
          </h1>
          
          <div className="bg-white/80 p-5 sm:p-6 rounded-2xl shadow-sm border border-brand-light/20 text-base sm:text-lg text-black/80 leading-relaxed">
            <p>
              The Tools Lab has been one of the most hands-on and practical components of my learning journey. 
              This experience was focused on technical proficiency and the strategic application of modern technology 
              to enhance learning, research, and design workflows.
            </p>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6 sm:space-y-8">
          {TOOLS_SECTIONS.map((section, index) => (
            <div 
              key={index} 
              className="bg-white/90 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-brand overflow-hidden"
            >
              <div className="p-5 sm:p-8">
                <div className="flex items-center mb-4">
                  <div className="mr-3 sm:mr-4 flex-shrink-0">
                    {getIcon(section.icon)}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-black">
                    <span className="text-brand mr-2">{index + 1}.</span>
                    {section.title}
                  </h2>
                </div>
                
                <p className="text-black/70 mb-6 pl-0 sm:pl-11 text-base sm:text-lg">
                  {section.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-0 sm:pl-11 bg-paper/50 p-4 sm:p-6 rounded-xl">
                  {/* Skills Column */}
                  <div>
                    <h3 className="font-bold text-black mb-3 flex items-center text-xs sm:text-sm uppercase tracking-wide">
                      <Icons.Zap size={16} className="mr-2 text-brand-light" /> Key Skills
                    </h3>
                    <ul className="space-y-2">
                      {section.skills.map((skill, idx) => (
                        <li key={idx} className="flex items-start text-black/70 text-sm">
                          <span className="h-1.5 w-1.5 bg-brand-light rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tools Column */}
                  <div>
                    <h3 className="font-bold text-black mb-3 flex items-center text-xs sm:text-sm uppercase tracking-wide">
                      <Icons.Cpu size={16} className="mr-2 text-brand" /> Tools Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {section.tools.map((tool, idx) => (
                        <span key={idx} className="bg-white border border-brand-light/30 text-black px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* External Links if present */}
                {section.links && (
                  <div className="mt-6 pl-0 sm:pl-11">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      {section.links.map((link, lIdx) => (
                        <a 
                          key={lIdx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-sm font-medium text-brand bg-brand-light/20 hover:bg-brand-light/30 px-4 py-2 rounded-lg transition-colors w-full sm:w-fit justify-center sm:justify-start"
                        >
                          {link.label} <ExternalLink size={14} className="ml-2" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Summary Footer */}
        <div className="mt-12 sm:mt-16 text-center bg-brand rounded-3xl p-6 sm:p-10 text-white shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Overall Reflection</h2>
          <p className="text-base sm:text-lg opacity-90 max-w-3xl mx-auto leading-relaxed">
            The Tools Lab enhanced my technical proficiency and strengthened my ability to use EdTech tools effectively for learning, teaching, and design. 
            It reinforced my ability to integrate multiple tools to solve problems and to think visually, analytically, and creatively.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ToolsLab;