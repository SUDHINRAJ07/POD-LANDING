import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { type ToolId } from './data/suiteData';
import { ScrollProgressBar, ScrollUpButton } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkflowMarquee } from './components/WorkflowMarquee';
import { ToolsDashboardSection } from './components/ToolsDashboardSection';
import { InteractiveStudioSection } from './components/InteractiveStudioSection';
import { TechnologySection } from './components/TechnologySection';
import { ProcessingAndTrimsSection } from './components/ProcessingAndTrimsSection';
import { PricingSection } from './components/PricingSection';
import { FooterAndModalSection } from './components/FooterAndModalSection';

export const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolId>('align');
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#ececef] text-[#141416] overflow-x-clip transition-colors duration-300">
        <ScrollProgressBar />

        <Navbar onOpenModal={() => setModalOpen(true)} />

        <main>
          <HeroSection />
          <WorkflowMarquee />
          <ToolsDashboardSection onSelectTool={setActiveTool} />
          <InteractiveStudioSection
            activeId={activeTool}
            onSelectTool={setActiveTool}
          />
          <TechnologySection />
          <ProcessingAndTrimsSection />
          <PricingSection />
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
