import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { type ToolId } from './data/suiteData';
import { ScrollProgressBar, ScrollUpButton } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { AdWelcomePrompt } from './components/AdWelcomePrompt';
import { HeroSection } from './components/HeroSection';
import { WorkflowMarquee } from './components/WorkflowMarquee';
import { ToolsDashboardSection } from './components/ToolsDashboardSection';
import { InteractiveStudioSection } from './components/InteractiveStudioSection';
import { TechnologySection } from './components/TechnologySection';
import { ProcessingAndTrimsSection } from './components/ProcessingAndTrimsSection';
import { FooterAndModalSection } from './components/FooterAndModalSection';

export const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolId>('align');
  const [modalOpen, setModalOpen] = useState(false);
  const [adPromptOpen, setAdPromptOpen] = useState(false);
  const [heroTrigger, setHeroTrigger] = useState<{ toolId: ToolId; seq: number } | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAdPromptOpen(true);
    }, 450);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSelectIssueFromAd = (toolId: ToolId) => {
    setActiveTool(toolId);
    setHeroTrigger((prev) => ({ toolId, seq: (prev?.seq ?? 0) + 1 }));
    setAdPromptOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreTechFromAd = () => {
    setAdPromptOpen(false);
    window.setTimeout(() => {
      document.getElementById('technology')?.scrollIntoView({ behavior: 'smooth' });
    }, 180);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#ececef] text-[#141416] transition-colors duration-300">
        <ScrollProgressBar />

        <Navbar onOpenModal={() => setModalOpen(true)} />

        <AdWelcomePrompt
          open={adPromptOpen}
          onClose={() => setAdPromptOpen(false)}
          onSelectIssue={handleSelectIssueFromAd}
          onExploreTech={handleExploreTechFromAd}
        />

        <main>
          <HeroSection
            heroTrigger={heroTrigger}
            onOpenAdPrompt={() => setAdPromptOpen(true)}
          />
          <WorkflowMarquee />
          <ToolsDashboardSection onSelectTool={setActiveTool} />
          <InteractiveStudioSection
            activeId={activeTool}
            onSelectTool={setActiveTool}
          />
          <TechnologySection />
          <ProcessingAndTrimsSection />
        </main>

        <FooterAndModalSection
          modalOpen={modalOpen}
          onOpenModal={() => setModalOpen(true)}
          onCloseModal={() => setModalOpen(false)}
        />

        <ScrollUpButton />
      </div>
    </MotionConfig>
  );
};

export default App;
