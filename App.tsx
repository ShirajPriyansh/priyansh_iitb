import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './views/Home';
import ToolsLab from './views/ToolsLab';
import Projects from './views/Projects';
import Skills from './views/Skills';
import Contact from './views/Contact';
import Footer from './components/Footer';
import ParticlesBackground from './components/ui/ParticlesBackground';
import { ViewState } from './types';

function App() {
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <Home />;
      case ViewState.SKILLS:
        return <Skills />;
      case ViewState.PROJECTS:
        return <Projects />;
      case ViewState.TOOLS_LAB:
        return <ToolsLab setView={setView} />;
      case ViewState.CONTACT:
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative text-black font-sans selection:bg-brand-light/40 selection:text-black">
      <ParticlesBackground />
      
      <Navbar currentView={currentView} setView={setView} />
      
      <main className="flex-grow w-full">
        {renderView()}
      </main>

      <Footer />
    </div>
  );
}

export default App;