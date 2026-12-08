import { useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import type { ProjectItem } from './data/projects';
import { AboutSection } from './sections/AboutSection';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ServicesSection } from './sections/ServicesSection';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [inquiryProject, setInquiryProject] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const openContact = (projectName = '') => {
    setInquiryProject(projectName);
    setContactOpen(true);
  };

  return (
    <main
      className="min-h-screen bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onContactClick={() => openContact()} />
      <MarqueeSection />
      <AboutSection onContactClick={() => openContact()} />
      <ServicesSection />
      <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        initialProject={inquiryProject}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(projectName) => openContact(projectName)}
      />
    </main>
  );
}

export default App;
