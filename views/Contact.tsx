import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Linkedin, Github, Mail, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 animate-fade-in flex flex-col justify-center text-black">
      <div className="max-w-4xl mx-auto w-full">
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-6 sm:p-12 border border-brand-light/20">
          <div className="text-center mb-10 sm:mb-12">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-black mb-4 sm:mb-6">
              Get In <span className="text-brand">Touch</span>
            </h1>
            <p className="text-base sm:text-xl text-black/70 max-w-2xl mx-auto">
              I'm always open to new opportunities and collaborations. Feel free to reach out to me via email or connect on social media.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12">
            <a 
              href={SOCIAL_LINKS.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 p-6 rounded-2xl bg-paper hover:bg-brand-light/20 hover:shadow-lg transition-all border border-brand-light/20 hover:border-brand-light"
            >
              <div className="p-4 bg-white rounded-full shadow-sm text-brand group-hover:scale-110 transition-transform">
                <Linkedin size={32} className="sm:w-10 sm:h-10" />
              </div>
              <div className="text-center">
                <h3 className="font-bold text-black text-lg">LinkedIn</h3>
                <span className="text-sm text-black/60 group-hover:text-brand">Connect with me</span>
              </div>
            </a>

            <a 
              href={SOCIAL_LINKS.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 p-6 rounded-2xl bg-paper hover:bg-brand-light/20 hover:shadow-lg transition-all border border-brand-light/20 hover:border-brand-light"
            >
              <div className="p-4 bg-white rounded-full shadow-sm text-black group-hover:scale-110 transition-transform">
                <Github size={32} className="sm:w-10 sm:h-10" />
              </div>
              <div className="text-center">
                <h3 className="font-bold text-black text-lg">GitHub</h3>
                <span className="text-sm text-black/60 group-hover:text-black">View my code</span>
              </div>
            </a>

            <a 
              href="mailto:contact@example.com" 
              className="group flex flex-col items-center gap-4 p-6 rounded-2xl bg-paper hover:bg-brand-light/20 hover:shadow-lg transition-all border border-brand-light/20 hover:border-brand-light"
            >
              <div className="p-4 bg-white rounded-full shadow-sm text-brand group-hover:scale-110 transition-transform">
                <Mail size={32} className="sm:w-10 sm:h-10" />
              </div>
              <div className="text-center">
                <h3 className="font-bold text-black text-lg">Email</h3>
                <span className="text-sm text-black/60 group-hover:text-brand">Send me a message</span>
              </div>
            </a>
          </div>

          <div className="text-center bg-black text-white p-6 sm:p-8 rounded-2xl shadow-inner">
             <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex items-center justify-center gap-2">
               <Send size={20} className="text-brand-light sm:w-6 sm:h-6" /> Let's Build Something Together
             </h3>
             <p className="text-white/70 text-sm sm:text-base">
               Whether you have a question or just want to say hi, I'll try my best to get back to you!
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;