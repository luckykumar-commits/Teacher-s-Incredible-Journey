import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Timeline from './components/Timeline';
import SamvednaSpotlight from './components/SamvednaSpotlight';
import Stats from './components/Stats';
import CTA from './components/CTA';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fcfdfc] font-sans antialiased text-gray-800">
      {/* Dynamic Header navbar */}
      <Navbar />

      {/* Main Structural Pages */}
      <main>
        {/* 1. Hero Block */}
        <Hero />

        {/* 2. Satarupa origin introduction */}
        <Intro />

        {/* 3. Landmark historic development timeline */}
        <Timeline />

        {/* Spotlight Case on National Educational Crusade */}
        <SamvednaSpotlight />

        {/* 6. Quantitative direct impact stats */}
        <Stats />

        {/* 9. Sponsoring calculators and contact engagement */}
        <CTA />
      </main>
    </div>
  );
}

