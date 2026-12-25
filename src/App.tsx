import React, { useState, useRef } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion } from 'motion/react';
import Header from './components/Header';
import ToolkitBento from './components/ToolkitBento';
import ArtisanDesk from './components/ArtisanDesk';
import Donation from './components/Donation';
import DocumentScene from './components/DocumentScene';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Support from './pages/Support';
import Contact from './pages/Contact';
import Donate from './pages/Donate';
import { ToolMode } from './types';

function Home() {
  const [selectedTool, setSelectedTool] = useState<ToolMode>('merge');

  // Scrolling References
  const bentoRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const donationRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (elementRef: React.RefObject<HTMLDivElement | null>) => {
    if (elementRef.current) {
      elementRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTool = (tool: ToolMode) => {
    setSelectedTool(tool);
    scrollToSection(deskRef);
  };

  return (
    <div className="pc-shell font-body text-[#1b1c19] bg-[#fbf9f4] min-h-screen relative overflow-x-hidden selection:bg-[#FF6B35]/20 selection:text-[#FF6B35]">
      <Header 
        onScrollToDesk={() => scrollToSection(deskRef)}
        onScrollToDonation={() => scrollToSection(donationRef)}
        onScrollToFeatures={() => scrollToSection(bentoRef)}
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] pt-32 pb-16 flex flex-col items-center justify-center overflow-hidden">
        <DocumentScene />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Tagline Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#00000b]/15 rounded-full font-mono text-xs md:text-sm uppercase tracking-[0.12em] font-semibold text-[#FF6B35] mb-7 bg-white shadow-sm"
          >
            Format. Convert. Deliver.
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="font-display text-5xl md:text-7xl font-bold text-[#00000b] mb-7 leading-[1.08] tracking-tight"
          >
            Your PDFs, <br /> 
            <span className="relative inline-block mt-2">
              Perfectly Crafted
              <span className="absolute bottom-2 left-0 w-full h-[9px] bg-[#FF6B35]/20 -z-10 rounded-sm"></span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-on-surface-variant font-body max-w-xl mx-auto text-base md:text-lg mb-9 leading-relaxed"
          >
            A physical-feel digital workshop for document artisans. Seamlessly stitch, split, secure, stamp, and format any file layout.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto"
          >
            <button 
              onClick={() => scrollToSection(deskRef)}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#00000b] text-[#fbf9f4] font-body font-semibold rounded-lg hover:bg-[#FF6B35] active:translate-y-0.5 transition-all shadow-[5px_5px_0px_rgba(26,26,46,0.15)] hand-drawn-border"
            >
              Start Crafting
            </button>
            <button 
              onClick={() => scrollToSection(bentoRef)}
              className="w-full sm:w-auto px-8 py-3.5 border border-[#00000b]/20 rounded-lg bg-white text-[#00000b] font-body font-semibold hover:border-[#00000b] hover:bg-[#f0eee9] transition-all"
            >
              Explore Tools
            </button>
          </motion.div>
        </div>
      </section>

      {/* Interactive Bento Features Section */}
      <div ref={bentoRef}>
        <ToolkitBento onSelectTool={handleSelectTool} />
      </div>

      {/* The Core Artisan Desk Workspace */}
      <div ref={deskRef}>
        <ArtisanDesk selectedTool={selectedTool} setSelectedTool={setSelectedTool} />
      </div>

      {/* Supporter Donation Box */}
      <div ref={donationRef}>
        <Donation />
      </div>

      {/* Common Enquiries FAQ Accordion */}
      <FAQ />

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/support" element={<Support />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate" element={<Donate />} />
      </Routes>
    </BrowserRouter>
  );
}
