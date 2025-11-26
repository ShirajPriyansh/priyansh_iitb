import React from 'react';
import { EXPERIENCES } from '../constants';
import { ArrowDown, Briefcase, Calendar, GraduationCap } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full animate-fade-in text-black">
      {/* Hero Section */}
      <section id="landing" className="min-h-[90vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 relative pt-16">
        <div className="space-y-6 z-10 animate-fade-in-up w-full max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight text-black drop-shadow-sm break-words">
            Priyansh <span className="text-brand">Kumar</span>
          </h1>
          <div className="h-1 w-16 sm:w-24 bg-brand mx-auto rounded-full"></div>
          <p className="text-lg sm:text-2xl text-black/80 font-light max-w-2xl mx-auto px-4">
            M.Tech in Educational Technology @ <b className="text-black">IIT Bombay</b>
          </p>
        </div>
        
        <div className="absolute bottom-10 animate-bounce cursor-pointer" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
          <ArrowDown className="text-brand h-8 w-8 sm:h-10 sm:w-10 hover:text-brand-light transition-colors" />
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 bg-white/40 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-black relative inline-block">
              About Me
              <span className="absolute bottom-0 left-0 w-full h-1 bg-brand-light/50 transform translate-y-2"></span>
            </h2>
          </div>
          <div className="text-base sm:text-lg leading-relaxed text-black/80 space-y-6 text-left md:text-center">
            <p>
              As an M.Tech student in Educational Technology at the Indian Institute of Technology Bombay, 
              I am passionate about leveraging technology to create innovative learning experiences. 
              My studies focus on the principles of instructional design, the development of educational software, 
              and the integration of technology into teaching and learning environments.
            </p>
            <p>
              This academic pursuit complements my professional background, which includes 19 months in the IT industry, 
              with 11 months dedicated as Salesforce Developer and Administrator. I have a strong foundation in Salesforce, 
              including Apex programming, LWC, and triggers, and am skilled in a range of technologies such as Java, HTML, CSS, JavaScript, and React.js.
            </p>
            <p>
              I am actively seeking a challenging role where I can combine my expertise in software development with my passion for educational technology. 
              My strengths include a <span className="font-bold text-brand">never-give-up attitude</span>, self-motivation, and strong problem-solving skills.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-black">Experience</h2>
          <div className="space-y-10 sm:space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <div key={index} className="relative pl-6 sm:pl-8 border-l-4 border-brand-light hover:border-brand transition-colors">
                <div className="absolute -left-[11px] top-0 h-5 w-5 rounded-full bg-brand ring-4 ring-paper"></div>
                <div className="bg-white/80 p-5 sm:p-6 rounded-xl shadow-sm border border-brand-light/20 hover:shadow-md transition-all">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 sm:mb-4 gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-black flex items-center gap-2">
                       <Briefcase size={20} className="text-brand flex-shrink-0" /> <span>{exp.role}</span>
                    </h3>
                    <span className="text-brand-dark font-medium bg-brand-light/20 px-3 py-1 rounded-full text-xs sm:text-sm flex items-center gap-1 w-fit whitespace-nowrap">
                      <Calendar size={14} /> {exp.period}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-black/70 mb-4">{exp.company}</h4>
                  <ul className="space-y-2">
                    {exp.description.map((desc, idx) => (
                      <li key={idx} className="text-black/70 flex items-start text-sm sm:text-base">
                        <span className="mr-2 text-brand-light mt-1.5 flex-shrink-0">•</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-16 sm:py-20 px-4 sm:px-6 bg-brand-light/10 mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-black">Education</h2>
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border-t-4 border-brand inline-block w-full max-w-2xl transform hover:-translate-y-1 transition-transform">
            <GraduationCap size={40} className="text-brand mx-auto mb-4 sm:w-12 sm:h-12" />
            <h3 className="text-xl sm:text-2xl font-bold text-black mb-2">M.Tech in Educational Technology</h3>
            <p className="text-base sm:text-lg text-black/70 font-medium mb-4">Indian Institute of Technology Bombay (IIT Bombay)</p>
            <p className="text-sm sm:text-base text-black/60">Currently pursuing a Master's degree, focusing on the intersection of technology and learning.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;