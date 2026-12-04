/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { FlagshipsSection } from './components/FlagshipsSection';
import { HeroSection } from './components/HeroSection';
import { MatrixModal } from './components/MatrixModal';
import { MatrixSection } from './components/MatrixSection';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { SwarmEngine } from './components/SwarmEngine';
import { MatrixProject } from './data/portfolio';

export default function App() {
  const [selectedMatrixProject, setSelectedMatrixProject] =
    useState<MatrixProject | null>(null);
  const [swarmRunKey, setSwarmRunKey] = useState(1);

  const handleReplaySwarm = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setSwarmRunKey((prev) => prev + 1);
  }, []);

  return (
    <div className="min-h-screen bg-[#060608] text-[#F4F4F5] font-sans overflow-x-hidden">
      <SwarmEngine runKey={swarmRunKey} />

      <Navbar />

      <main>
        <HeroSection />
        <PhilosophySection />
        <FlagshipsSection />
        <MatrixSection onSelectProject={setSelectedMatrixProject} />
      </main>

      <ContactFooter onReplaySwarm={handleReplaySwarm} />

      <MatrixModal
        project={selectedMatrixProject}
        onClose={() => setSelectedMatrixProject(null)}
        onSelectProject={setSelectedMatrixProject}
      />
    </div>
  );
}
