import React from 'react';
import { SKILLS } from '../constants';
import { CheckCircle } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 animate-fade-in text-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-black mb-4 sm:mb-6">
            Skills & <span className="text-brand">Tools</span>
          </h1>
          <p className="text-base sm:text-xl text-black/70 max-w-2xl mx-auto px-2">
            A comprehensive overview of my technical expertise, design capabilities, and professional competencies.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {SKILLS.map((skillGroup, index) => (
            <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-light/20 group">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-brand border-b border-brand-light/20 pb-3 flex items-center">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {skillGroup.items.map((item, idx) => (
                  <div key={idx} className="flex items-center bg-white px-3 sm:px-4 py-2 rounded-lg border border-brand-light/30 hover:border-brand transition-colors">
                     <CheckCircle size={16} className="text-brand mr-2 flex-shrink-0" />
                     <span className="text-sm sm:text-base text-black font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;