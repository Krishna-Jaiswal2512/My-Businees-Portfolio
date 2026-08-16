/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import SelectedWork from './components/SelectedWork';
import Process from './components/Process';
import TechStack from './components/TechStack';
import WhyUs from './components/WhyUs';
import ProjectCalculator from './components/ProjectCalculator';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TechnologyDetails from './components/TechnologyDetails';

export default function App() {

  const [lockedConfig, setLockedConfig] = useState<string>('');

  const handleConfigLock = (configText: string) => {
    setLockedConfig(configText);
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* MAIN WEBSITE */}
        <Route
          path="/"
          element={
            <div className="bg-black text-white relative min-h-screen font-sans antialiased selection:bg-neon-green selection:text-black">

              {/* Immersive radial glow background accent */}
              <div className="absolute top-0 inset-x-0 h-[800px] pointer-events-none bg-[radial-gradient(circle_at_50%_-20%,rgba(34,197,94,0.12),transparent_60%)] z-0" />

              {/* Premium custom reticle cursor tracker */}
              <CustomCursor />

              {/* Futuristic scanning background grid */}
              <div className="fixed inset-0 terminal-grid pointer-events-none opacity-40 z-0" />
              <div className="fixed inset-0 scanline pointer-events-none opacity-20 z-0" />

              {/* Left fixed side rail */}
              <aside className="hidden lg:flex fixed left-0 top-20 bottom-12 w-16 border-r border-cyber-border flex-col items-center py-8 justify-between z-30 bg-black select-none">

                <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] uppercase font-mono tracking-[0.4em] text-cyber-text-muted/60">
                  Est. 2026 // SF_BAY_AREA
                </div>

                <div className="flex flex-col space-y-6">
                  <div className="w-1.5 h-1.5 bg-cyber-border-active rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse"></div>
                  <div className="w-1.5 h-1.5 bg-cyber-border-active rounded-full"></div>
                </div>

                <div className="[writing-mode:vertical-rl] text-[10px] uppercase font-mono tracking-[0.4em] text-cyber-text-muted/60">
                  37.7749_122.4194
                </div>

              </aside>

              {/* Header */}
              <Navbar />

              {/* Main Container */}
              <main className="relative z-10 lg:pl-16">

                <Hero />

                <Services />

                {/* <SelectedWork /> */}

                <Process />

                <TechStack />

                <WhyUs />

                {/* <ProjectCalculator onConfigLock={handleConfigLock} /> */}

                <Contact lockedConfig={lockedConfig} />

              </main>

              <Footer />

            </div>
          }
        />

        {/* TECHNOLOGY PAGE */}
        <Route
          path="/technology/:id"
          element={<TechnologyDetails />}
        />

      </Routes>
    </BrowserRouter>
  );
}