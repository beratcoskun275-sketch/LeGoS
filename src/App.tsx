/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LiveSupportWidget } from './components/LiveSupportWidget';
import { ModulesSection } from './components/ModulesSection';
import { Navbar } from './components/Navbar';
import { TechSection } from './components/TechSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <a
          href="#ana-icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1E3A8A] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
        >
          Ana içeriğe atla
        </a>

        <Navbar />

        <main id="ana-icerik" className="flex-1">
          <Hero />
          <DownloadSection />
          <AboutSection />
          <ModulesSection />
          <TechSection />
        </main>

        <Footer />
        <LiveSupportWidget />
      </div>
    </MotionConfig>
  );
}
