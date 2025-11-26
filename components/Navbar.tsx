import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (view: ViewState) => {
    setView(view);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getLinkClass = (view: ViewState) => {
    return currentView === view 
      ? "text-brand font-bold" 
      : "hover:text-brand-light transition-colors";
  };

  const getMobileLinkClass = (view: ViewState) => {
    return currentView === view 
      ? "text-left text-brand font-bold py-3 px-4 bg-brand-light/10 rounded-lg" 
      : "text-left text-black hover:text-brand-light py-3 px-4";
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-paper/80 backdrop-blur-md z-50 border-b border-brand-light/20 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <button 
          onClick={() => handleNav(ViewState.HOME)}
          className="text-xl sm:text-2xl font-bold text-black hover:text-brand transition-colors truncate max-w-[70%]"
        >
          Priyansh Kumar
        </button>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center space-x-8 text-black font-medium">
          <button onClick={() => handleNav(ViewState.HOME)} className={getLinkClass(ViewState.HOME)}>
            Home
          </button>
          <button onClick={() => handleNav(ViewState.SKILLS)} className={getLinkClass(ViewState.SKILLS)}>
            Skills
          </button>
          <button onClick={() => handleNav(ViewState.PROJECTS)} className={getLinkClass(ViewState.PROJECTS)}>
            Projects
          </button>
          <button onClick={() => handleNav(ViewState.TOOLS_LAB)} className={getLinkClass(ViewState.TOOLS_LAB)}>
            Tools Lab
          </button>
          <button 
            onClick={() => handleNav(ViewState.CONTACT)} 
            className={`px-4 py-2 rounded-full transition-all transform hover:scale-105 shadow-md ${
              currentView === ViewState.CONTACT 
              ? "bg-brand text-white" 
              : "bg-black text-white hover:bg-brand"
            }`}
          >
            Contact
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="sm:hidden text-black hover:text-brand focus:outline-none p-1"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="sm:hidden bg-paper border-t border-brand-light/20 shadow-xl absolute w-full left-0 animate-fade-in">
          <div className="flex flex-col p-4 space-y-2">
            <button onClick={() => handleNav(ViewState.HOME)} className={getMobileLinkClass(ViewState.HOME)}>
              Home
            </button>
            <button onClick={() => handleNav(ViewState.SKILLS)} className={getMobileLinkClass(ViewState.SKILLS)}>
              Skills
            </button>
            <button onClick={() => handleNav(ViewState.PROJECTS)} className={getMobileLinkClass(ViewState.PROJECTS)}>
              Projects
            </button>
            <button onClick={() => handleNav(ViewState.TOOLS_LAB)} className={getMobileLinkClass(ViewState.TOOLS_LAB)}>
              Tools Lab
            </button>
            <button onClick={() => handleNav(ViewState.CONTACT)} className={getMobileLinkClass(ViewState.CONTACT)}>
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;