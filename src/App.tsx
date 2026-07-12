/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ClubGallery from './components/ClubGallery';
import Achievements from './components/Achievements';
import MediaGallery from './components/MediaGallery';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-slate-950 text-slate-100 font-sans antialiased min-h-screen selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Navigation Header */}
      <Navbar />

      {/* Hero Welcome Stage */}
      <Hero />

      {/* Main Sections Wrapper with subtle structural aesthetics */}
      <main className="relative overflow-hidden">
        {/* Elegant Dark Custom Glow Background Orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none z-0" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] -ml-24 -mb-24 pointer-events-none z-0" />

        {/* Section 1: About Biography & Avatar */}
        <About />

        {/* Section 2: Hot Music Club Achievements & Upload Wall */}
        <ClubGallery />

        {/* Section 3: Music & Academic Talent Competition Awards */}
        <Achievements />

        {/* Section 4: Live Video Upload & YouTube Player */}
        <MediaGallery />
      </main>

      {/* Footer Branding & Disclaimer */}
      <Footer />
    </div>
  );
}
