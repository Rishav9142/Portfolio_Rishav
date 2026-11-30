/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LenisProvider } from './components/LenisProvider';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { ProjectsAndResearch } from './components/CardDeck';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <LenisProvider paused={isResumeOpen}>
      <div
        style={{
          backgroundColor: 'var(--bg-base)',
          minHeight: '100vh',
          position: 'relative',
          color: 'var(--text-primary)',
        }}
      >
        {/* Hero Section */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* About Section */}
        <About />

        {/* Skills Precision Arsenal */}
        <Skills />

        {/* Academic Foundation (Education) */}
        <Education />

        {/* Career Timeline (Experience) */}
        <Experience />

        {/* Architecture Builds & Research Papers */}
        <ProjectsAndResearch />

        {/* Footer & Magnetic CTA */}
        <Footer />

        {/* High-Fidelity Resume Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </LenisProvider>
  );
}
